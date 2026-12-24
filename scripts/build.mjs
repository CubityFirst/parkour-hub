// Builds every game into dist/<slug>/ with the matching Vite base path, then
// renders the landing page into dist/index.html. Entries with `pkg` are parkour-bench
// packages: their prebuilt dist/ is copied in and their card text comes from the manifest.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { companies, companyOf, lineOf, OTHER } from '../companies.mjs';
import { costs } from '../costs.mjs';
import { games as entries } from '../games.mjs';
import { mechanics } from '../mechanics.mjs';
import { releases } from '../releases.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const only = process.argv.slice(2);

const games = entries
  .map((g) => {
    if (!g.pkg) return g;
    const pkg = resolve(root, g.pkg);
    const m = JSON.parse(readFileSync(join(pkg, 'manifest.json'), 'utf8'));
    // Fields set in games.mjs win, so a card's text can be overridden without repackaging.
    return { model: m.model.family, effort: m.model.effort, title: m.title, blurb: m.blurb, status: m.status, createdAt: m.createdAt, fixRounds: m.fixRounds?.length, ...g, pkg };
  })
  .filter((g) => g.status !== 'failed');

mkdirSync(dist, { recursive: true });
// Clear dist's contents rather than dist itself: on Windows a running `cf dev` holds the folder open.
if (only.length === 0) {
  for (const entry of readdirSync(dist)) rmSync(join(dist, entry), { recursive: true, force: true });
}

// Every game shares one origin, and models pick similar localStorage keys ("rooftop-flow.settings").
// This runs first on each game's page and namespaces its localStorage under "<slug>:", so games
// can't read, overwrite or clear each other's saves. Direct property access (localStorage.foo)
// isn't covered; the games here use getItem/setItem.
const storageShim = (slug) => `<script>/* parkour-hub: per-game localStorage */(()=>{try{
const L=localStorage,P=${JSON.stringify(slug + ':')},S=Storage.prototype;
const get=S.getItem,set=S.setItem,del=S.removeItem,key=S.key,len=Object.getOwnPropertyDescriptor(S,'length').get;
const mine=()=>{const o=[];for(let i=0,n=len.call(L);i<n;i++){const k=key.call(L,i);if(k!==null&&k.startsWith(P))o.push(k)}return o};
S.getItem=function(k){return get.call(this,this===L?P+k:k)};
S.setItem=function(k,v){return set.call(this,this===L?P+k:k,v)};
S.removeItem=function(k){return del.call(this,this===L?P+k:k)};
S.key=function(i){if(this!==L)return key.call(this,i);const k=mine()[i];return k===undefined?null:k.slice(P.length)};
S.clear=(c=>function(){if(this!==L)return c.call(this);for(const k of mine())del.call(L,k)})(S.clear);
Object.defineProperty(S,'length',{configurable:true,get(){return this===L?mine().length:len.call(this)}});
}catch(e){}})();</script>`;

function isolateStorage(outDir, slug) {
  const index = join(outDir, 'index.html');
  const html = readFileSync(index, 'utf8');
  if (html.includes('parkour-hub: per-game localStorage')) return;
  const shim = storageShim(slug);
  writeFileSync(index, /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (m) => `${m}\n${shim}`) : shim + html);
}

for (const game of games) {
  if (only.length && !only.includes(game.slug)) continue;
  const outDir = join(dist, game.slug);
  if (game.pkg) {
    console.log(`\n=== ${game.slug} (package ${game.pkg})`);
    rmSync(outDir, { recursive: true, force: true });
    cpSync(join(game.pkg, 'dist'), outDir, { recursive: true });
  } else if (game.prebuilt) {
    // A finished build whose source folder no longer exists, copied in as-is.
    console.log(`\n=== ${game.slug} (prebuilt ${game.prebuilt})`);
    rmSync(outDir, { recursive: true, force: true });
    cpSync(resolve(root, game.prebuilt), outDir, { recursive: true });
  } else {
    const cwd = resolve(root, game.dir);
    const vite = join(cwd, 'node_modules', 'vite', 'bin', 'vite.js');
    if (!existsSync(vite)) {
      throw new Error(`${game.slug}: no Vite install in ${cwd} - run npm install there first`);
    }
    console.log(`\n=== ${game.slug} (${cwd})`);
    const run = spawnSync(
      process.execPath,
      [vite, 'build', '--base', `/${game.slug}/`, '--outDir', outDir, '--emptyOutDir', '--logLevel', 'warn'],
      { cwd, stdio: 'inherit' },
    );
    if (run.status !== 0) throw new Error(`${game.slug}: vite build failed`);
  }
  // Cloudflare only honours _headers at the asset root; the worker sets headers instead.
  rmSync(join(outDir, '_headers'), { force: true });
}
// Also covers games that weren't rebuilt this time (a partial build, or a missing source folder).
for (const game of games) {
  if (existsSync(join(dist, game.slug, 'index.html'))) isolateStorage(join(dist, game.slug), game.slug);
}

// Landing page: site/ is copied as-is, with the game cards injected into index.html.
cpSync(join(root, 'site'), dist, { recursive: true });
for (const g of games) {
  if (g.pkg && existsSync(join(g.pkg, 'thumbnail.webp'))) cpSync(join(g.pkg, 'thumbnail.webp'), join(dist, 'shots', `${g.slug}.webp`));
}
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Games from the same model share one card, with an effort picker to switch between builds.
const efforts = ['minimal', 'low', 'medium', 'high', 'xhigh', 'max', 'persistent'];
const rank = (e) => {
  const base = (e ?? '').replace(/-ultracode$/, '');
  return (efforts.includes(base) ? efforts.indexOf(base) : efforts.length) + (base === e ? 0 : 0.5);
};
const families = [];
for (const g of games) {
  let family = families.find((f) => f.model === g.model);
  if (!family) families.push((family = { model: g.model, games: [] }));
  family.games.push(g);
}
for (const f of families) f.games.sort((a, b) => rank(a.effort) - rank(b.effort));

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = (d) => {
  const [y, m, day] = d.slice(0, 10).split('-').map(Number);
  return day ? `${day} ${months[m - 1]} ${y}` : `${months[m - 1]} ${y}`;
};
const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
// Some manifests' blurbs borrow a feature name from the game that inspired the brief. The hub
// doesn't use that game's vocabulary, so it's reworded here; the packages stay as they are.
const reword = (text) => text
  .replace(/\bRunner['\u2019]?s? Vision(?=\s+[a-z])(?!\s+(?:and|or|with|on|in|for|to)\b)\s+/gi, '')
  .replace(/\bRunner['\u2019]?s? Vision\b/gi, (m, at) => (at ? 'route highlighting' : 'Route highlighting'))
  .replace(/^[a-z]/, (c) => c.toUpperCase());
for (const g of games) g.blurb = reword(g.blurb);

const shotImg = (g, loading = 'lazy') =>
  existsSync(join(dist, 'shots', `${g.slug}.webp`))
    ? `<img src="/shots/${g.slug}.webp" alt="" loading="${loading}" decoding="async" width="640" height="360">`
    : '';
// "xhigh-ultracode" reads as "xhigh + Ultracode"; "default" means the model has no effort setting.
const effortLabel = (e) => (!e || e === 'default' ? '' : e.replace(/-ultracode$/, ' + Ultracode'));
// Estimated API cost from costs.mjs: cents below $10, whole dollars from there up.
const fmtCost = (usd) => '$' + (usd < 10 ? usd.toFixed(2) : Math.round(usd).toLocaleString('en-US'));
// Date and fix rounds come straight from the manifest, so games without one (dir and prebuilt
// entries) don't show them.
const facts = (g) => {
  const items = [
    g.status === 'partial' && '<li class="partial">Unfinished</li>',
    g.createdAt && `<li>Built <time datetime="${g.createdAt.slice(0, 10)}">${fmtDate(g.createdAt)}</time></li>`,
    g.fixRounds !== undefined && `<li>${g.fixRounds ? plural(g.fixRounds, 'fix round') : 'No fix rounds'}</li>`,
    costs[g.slug] !== undefined && `<li>Est. cost ${fmtCost(costs[g.slug])}</li>`,
  ].filter(Boolean);
  return items.length ? `
          <ul class="facts">${items.join('')}</ul>` : '';
};
// How each build plays, from mechanics.mjs: the wording on the cards, then in the filters.
const plays = {
  slide: {
    label: 'Slide', any: 'Any slide',
    values: { hold: ['Hold', 'Hold to slide'], toggle: ['One press', 'One-press slide'], mixed: ['Mixed', 'Mixed slide'], broken: ['Broken', 'Broken slide'] },
  },
  lean: {
    label: 'Wall lean', any: 'Any wall lean',
    values: { into: ['Into wall', 'Leans into wall'], away: ['Away', 'Leans away'], varies: ['Varies', 'Lean varies'], none: ['None', 'No wall lean'], broken: ['Broken', 'Broken lean'] },
  },
  zipline: { label: 'Zipline', any: 'Any zipline', values: { true: ['Yes', 'Has a zipline'], false: ['No', 'No zipline'] } },
};
// undefined means "not checked", which is never shown as "no". An unknown value counts as unchecked.
const play = (g, field) => {
  const value = mechanics[g.slug]?.[field];
  return value != null && Object.hasOwn(plays[field].values, String(value)) ? String(value) : undefined;
};
const moves = (g) => `
          <dl class="moves">${Object.entries(plays).map(([field, { label, values }]) => {
            const value = play(g, field);
            const cls = value === undefined ? ' class="unknown"' : value === 'broken' ? ' class="broken"' : '';
            return `<div><dt>${label}</dt><dd${cls}>${value === undefined ? 'Not checked' : values[value][0]}</dd></div>`;
          }).join('')}</dl>`;
const playData = (g) => Object.keys(plays).map((field) => (play(g, field) === undefined ? '' : ` data-${field}="${play(g, field)}"`)).join('');
const info = (g) => `
          <strong class="title">${esc(g.title)}</strong>
          <p>${esc(g.blurb)}</p>${moves(g)}${facts(g)}
          <span class="play">Play <span aria-hidden="true">→</span></span>`;
// data-* on each build is what the page's search, filters and comparison read.
const infoLink = (g) => `
        <a class="v-info" data-v="${g.slug}" data-effort="${esc(g.effort ?? '')}" data-label="${esc(effortLabel(g.effort))}"${g.status === 'partial' ? ' data-partial' : ''}${playData(g)} href="/${g.slug}/">${info(g)}
        </a>`;
// Each picker option reveals its own shot and text; the rules are generated per build.
const variantCss = [];
const modelAnchor = (model) => 'model-' + model.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const compareButton = '<button class="compare-add" type="button" aria-pressed="false">Compare</button>';
const cardHead = (f, h) => `
          <${h} class="model">${esc(f.model)}</${h}>${releases[f.model] ? `
          <div class="released">Released ${fmtDate(releases[f.model].date)}</div>` : ''}`;
const topBuild = (f) => f.games.filter((g) => !(g.effort ?? '').endsWith('-ultracode')).at(-1) ?? f.games.at(-1);
function card(f, i, h = 'h3') {
  const attrs = `id="${modelAnchor(f.model)}" data-model="${esc(f.model)}" data-company="${esc(companyOf(f.games[0]))}"`;
  if (f.games.length === 1) {
    const [g] = f.games;
    return `
      <article class="card" ${attrs}>
        <div class="shot"><a class="v-shot" data-v="${g.slug}" href="/${g.slug}/" tabindex="-1" aria-hidden="true">${shotImg(g)}</a></div>
        <div class="body">${cardHead(f, h)}
          <div class="only-effort">${esc(effortLabel(g.effort) ? `${effortLabel(g.effort)} effort only` : 'No effort setting')}</div>${infoLink(g)}
          ${compareButton}
        </div>
      </article>`;
  }
  for (const g of f.games) {
    const on = `.family:has(#pick-${g.slug}:checked)`;
    variantCss.push(`${on} .v-shot[data-v="${g.slug}"] { display: block; }`);
    variantCss.push(`${on} .v-info[data-v="${g.slug}"] { display: flex; }`);
  }
  const shots = f.games
    .map((g) => `<a class="v-shot" data-v="${g.slug}" href="/${g.slug}/" tabindex="-1" aria-hidden="true">${shotImg(g)}</a>`)
    .join('');
  // An '<effort>-ultracode' build isn't its own segment: an Ultracode switch under the picker swaps it with
  // its base effort, and stays on while you move between efforts that have an ultracode build.
  const ucOf = (g) => f.games.find((u) => u.effort === `${g.effort}-ultracode`);
  const bases = f.games.filter((g) => !(g.effort ?? '').endsWith('-ultracode') || !f.games.some((b) => `${b.effort}-ultracode` === g.effort));
  const pairs = bases.map((g) => [g, ucOf(g)]).filter(([, u]) => u);
  // Start on the highest plain effort; a family with only ultracode builds starts on its last one.
  const picked = topBuild(f).slug;
  const radio = (g, extra = '') =>
    `<input type="radio" name="effort-${i}" id="pick-${g.slug}"${g.slug === picked ? ' checked' : ''}${extra}>`;
  const options = bases
    .map((g, n) => {
      const u = ucOf(g);
      const edge = n === 0 ? ' seg-first' : n === bases.length - 1 ? ' seg-last' : '';
      const plain = `${radio(g)}<label class="seg${u ? ' has-uc' : ''}${edge}" for="pick-${g.slug}">${esc(g.effort ?? g.slug)}</label>`;
      return u
        ? `
          ${plain}${radio(u, ` class="uc" aria-label="${esc(g.effort)}, ultracode"`)}<label class="seg seg-uc${edge}" for="pick-${u.slug}">${esc(g.effort)}</label>`
        : `
          ${plain}`;
    })
    .join('');
  const knob = '<span class="track" aria-hidden="true"></span>Ultracode';
  for (const [g, u] of pairs) {
    variantCss.push(`.family:has(#pick-${g.slug}:checked) .uc-off[for="pick-${u.slug}"] { display: inline-flex; }`);
    variantCss.push(`.family:has(#pick-${u.slug}:checked) .uc-on[for="pick-${g.slug}"] { display: inline-flex; }`);
    variantCss.push(`.family:has(#pick-${g.slug}:checked) .uc-na, .family:has(#pick-${u.slug}:checked) .uc-na { display: none; }`);
  }
  const toggle = pairs.length
    ? `
          <div class="uc-switch">${pairs
            .map(([g, u]) => `
            <label class="uc-off" for="pick-${u.slug}">${knob}</label>
            <label class="uc-on" for="pick-${g.slug}">${knob}</label>`)
            .join('')}
            <span class="uc-na">${knob} <small>not run at this effort</small></span>
          </div>`
    : '';
  const infos = f.games.map(infoLink).join('');
  return `
      <article class="card family" ${attrs}>
        <div class="shot">${shots}</div>
        <div class="body">${cardHead(f, h)}
          <fieldset class="efforts">
            <legend>${esc(f.model)} effort level</legend>${options}
          </fieldset>${toggle}${infos}
          ${compareButton}
        </div>
      </article>`;
}

// One section per company, in companies.mjs order, oldest release first inside; models with no
// known release date go last, in games.mjs order.
// data-span lets small companies share a row of the page grid (see .sections in site/index.html).
const sections = [...companies.map((c) => c.name), OTHER]
  .map((name) => ({
    name,
    families: families
      .filter((f) => companyOf(f.games[0]) === name)
      .sort((a, b) => (releases[a.model]?.date ?? '9999').localeCompare(releases[b.model]?.date ?? '9999')),
  }))
  .filter((s) => s.families.length);
const anchor = (name) => 'co-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Within a company, versions of one model family (every Opus, every Sonnet...) sit together under
// their own heading. Families run in order of their first release, and models oldest to newest inside them. A
// company where no family has two models keeps one plain grid.
const linesOf = (s) => {
  const lines = [];
  for (const f of s.families) {
    const name = lineOf(f.games[0]);
    const line = lines.find((l) => l.name === name);
    if (line) line.families.push(f);
    else lines.push({ name, families: [f] });
  }
  return lines.length > 1 && lines.some((l) => l.families.length > 1) ? lines : null;
};
let n = 0;
const grid = (list, h) => `<div class="grid">${list.map((f) => card(f, n++, h)).join('')}
      </div>`;
const cards = sections
  .map((s) => {
    const builds = s.families.reduce((sum, f) => sum + f.games.length, 0);
    const lines = linesOf(s);
    const body = lines
      ? `<div class="lines">${lines.map((l) => `
      <div class="line" data-span="${Math.min(l.families.length, 3)}">
        <h3 class="line-head">${esc(l.name)}</h3>
        ${grid(l.families, 'h4')}
      </div>`).join('')}
      </div>`
      : grid(s.families);
    return `
    <section class="company" id="${anchor(s.name)}" aria-labelledby="${anchor(s.name)}-h" data-span="${Math.min(s.families.length, 3)}">
      <div class="company-head">
        <h2 id="${anchor(s.name)}-h">${esc(s.name)}</h2>
        <span>${plural(s.families.length, 'model')} · ${plural(builds, 'build')}</span>
      </div>
      ${body}
    </section>`;
  })
  .join('');
// Release timeline: one row per company, a marker per model at its public release date, each
// linking to the model's card. Positions are percentages of the date range; labels that would
// overlap within a row drop to a second (third...) line, assuming the track's minimum width.
const TRACK_PX = 940; // matches .timeline-track min-width in site/index.html
const parseDay = (d) => new Date(d.length === 7 ? d + '-15' : d).getTime();
const dated = families
  .map((f) => ({ f, r: releases[f.model] }))
  .filter(({ r }) => r)
  .map(({ f, r }) => ({ f, date: r.date, t: parseDay(r.date), company: companyOf(f.games[0]), label: r.version ? `${f.model} ${r.version}` : f.model }));
let timeline = '';
if (dated.length) {
  const first = new Date(Math.min(...dated.map((d) => d.t)));
  const last = new Date(Math.max(...dated.map((d) => d.t)));
  const start = Date.UTC(first.getUTCFullYear(), first.getUTCMonth() - 1, 1);
  const end = Date.UTC(last.getUTCFullYear(), last.getUTCMonth() + 2, 1);
  const pct = (t) => ((t - start) / (end - start)) * 100;
  const ticks = [];
  const years = [];
  for (let y = new Date(start).getUTCFullYear(), m = new Date(start).getUTCMonth(); Date.UTC(y, m, 1) <= end; m++) {
    if (m === 12) { m = 0; y++; }
    const t = Date.UTC(y, m, 1);
    if (t > end) break;
    if (m === 0) years.push(`<span style="left:${pct(t).toFixed(2)}%"></span>`);
    if (m % 3 === 0) ticks.push(`<span class="tick${m === 0 ? ' year' : ''}${pct(t) < 2 ? ' start' : ''}" style="left:${pct(t).toFixed(2)}%">${m === 0 ? y : months[m]}</span>`);
  }
  const rows = [...companies.map((c) => c.name), OTHER]
    .map((name) => dated.filter((d) => d.company === name).sort((a, b) => a.t - b.t))
    .filter((r) => r.length)
    .map((r) => {
      // Each line keeps the pixel spans it already holds; a label goes on the first line it fits.
      // Labels that would run off the right end sit to the left of their dot instead.
      const lines = [];
      const marks = r.map((d) => {
        const x = (pct(d.t) / 100) * TRACK_PX;
        const w = d.label.length * 7.2 + 22;
        const flip = x + w > TRACK_PX;
        const span = flip ? [x - w, x + 6] : [x - 6, x + w];
        let line = lines.findIndex((l) => l.every(([a, b]) => span[1] + 8 <= a || span[0] >= b + 8));
        if (line === -1) line = lines.push([]) - 1;
        lines[line].push(span);
        return `<a class="mark${flip ? ' flip' : ''}" href="#${modelAnchor(d.f.model)}" style="left:${pct(d.t).toFixed(2)}%;--line:${line}" title="${esc(d.label)}, released ${fmtDate(d.date)}"><span class="dot"></span>${esc(d.label)}</a>`;
      });
      return `
        <div class="tl-row" style="--lines:${lines.length}">
          <div class="tl-company">${esc(r[0].company)}</div>
          <div class="tl-marks">${marks.join('')}</div>
        </div>`;
    });
  timeline = `
    <section class="timeline" id="timeline" aria-labelledby="timeline-h">
      <div class="timeline-head">
        <h2 id="timeline-h">Release timeline</h2>
        <p>When each model became publicly available. Pick one to jump to its card.</p>
      </div>
      <div class="timeline-scroll" tabindex="0" role="group" aria-label="Release timeline, scrolls sideways">
        <div class="timeline-track">
          <div class="tl-years" aria-hidden="true">${years.join('')}</div>${rows.join('')}
          <div class="tl-row tl-axis"><div class="tl-company"></div><div class="tl-ticks">${ticks.join('')}</div></div>
        </div>
      </div>
    </section>`;
}
const nav = sections.map((s) => `<a href="#${anchor(s.name)}">${esc(s.name)}</a>`).join('')
  + (timeline ? '<a class="to-end" href="#timeline">Timeline</a>' : '')
  + `<a${timeline ? '' : ' class="to-end"'} href="#guide">Card guide</a>`;
// The newest models by public release date, for the strip under the header. Each links to its card,
// where every effort level can be played, and shows the build that card opens on.
const NEWEST = 4;
const newest = families
  .filter((f) => releases[f.model])
  .sort((a, b) => releases[b.model].date.localeCompare(releases[a.model].date))
  .slice(0, NEWEST)
  .map((f) => `
          <li><a href="#${modelAnchor(f.model)}">
            <span class="latest-shot">${shotImg(topBuild(f), 'eager')}</span>
            <span class="latest-text"><strong>${esc(f.model)}</strong> <span>${esc(companyOf(f.games[0]))}</span><span>${fmtDate(releases[f.model].date)}</span></span>
          </a></li>`)
  .join('');
// The effort filter offers every plain effort level that some build used.
const effortOptions = [...new Set(games.map((g) => (g.effort ?? '').replace(/-ultracode$/, '')))]
  .filter((e) => e && e !== 'default')
  .sort((a, b) => rank(a) - rank(b))
  .map((e) => `<option value="${esc(e)}">${esc(e)}</option>`)
  .join('');
// A filter per mechanic, offering only the values some build has.
const playFilters = Object.entries(plays)
  .map(([field, { label, any, values }]) => {
    const used = Object.keys(values).filter((v) => games.some((g) => play(g, field) === v));
    return used.length ? `
          <select id="${field}" data-play aria-label="${label}"><option value="">${any}</option>${used.map((v) => `<option value="${v}">${values[v][1]}</option>`).join('')}</select>` : '';
  })
  .join('');
// The header spells its count out: "One brief, thirty-eight runners".
const words = (n) => {
  const small = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const tens = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  if (n < 20) return small[n];
  return n < 100 ? tens[Math.floor(n / 10) - 2] + (n % 10 ? `-${small[n % 10]}` : '') : String(n);
};
const indexPath = join(dist, 'index.html');
writeFileSync(
  indexPath,
  readFileSync(indexPath, 'utf8')
    .replace('<!-- GAMES -->', cards)
    .replace('<!-- COMPANY-NAV -->', nav)
    .replace('<!-- TIMELINE -->', timeline)
    .replace('<!-- NEWEST -->', newest)
    .replace('<!-- EFFORT-OPTIONS -->', effortOptions)
    .replace('<!-- PLAY-FILTERS -->', playFilters)
    .replace('<!-- models-in-words -->', words(families.length))
    .replace('/* VARIANTS */', variantCss.join('\n        '))
    .replaceAll('<!-- count -->', String(games.length))
    .replaceAll('<!-- models -->', String(families.length))
    .replaceAll('<!-- companies -->', String(sections.length)),
);
// Catches wording that `reword` doesn't cover, such as a new manifest naming the inspiring game.
for (const g of games) {
  if (/mirror['\u2019]?s edge|runner['\u2019]?s? vision/i.test(`${g.title} ${g.blurb}`)) console.warn(`warning: ${g.slug}: card text names the inspiring game`);
}
// mechanics.mjs is filled in by hand, so say what it lacks, and what in it can't be used.
for (const [slug, entry] of Object.entries(mechanics)) {
  const g = games.find((x) => x.slug === slug);
  if (!g) { console.warn(`warning: mechanics.mjs: no game called ${slug}`); continue; }
  for (const [field, value] of Object.entries(entry)) {
    if (!Object.hasOwn(plays, field)) console.warn(`warning: mechanics.mjs: ${slug}: unknown field ${field}`);
    else if (value != null && play(g, field) === undefined) console.warn(`warning: mechanics.mjs: ${slug}: unknown ${field} value ${JSON.stringify(value)}`);
  }
}
const unchecked = games
  .map((g) => [g.slug, Object.keys(plays).filter((field) => play(g, field) === undefined)])
  .filter(([, missing]) => missing.length);
if (unchecked.length) {
  const all = Object.keys(plays).length;
  console.log(`\nNo mechanics data for ${plural(unchecked.length, 'build')} (add them to mechanics.mjs):\n  ${unchecked.map(([slug, missing]) => (missing.length === all ? slug : `${slug} (${missing.join(', ')})`)).join(', ')}`);
}
for (const slug of Object.keys(costs)) {
  if (!games.some((g) => g.slug === slug)) console.warn(`warning: costs.mjs: no game called ${slug}`);
}
const uncosted = games.filter((g) => costs[g.slug] === undefined).map((g) => g.slug);
if (uncosted.length) console.log(`\nNo estimated cost for ${plural(uncosted.length, 'build')} (costs.mjs):\n  ${uncosted.join(', ')}`);
// /version.json says which build is live: the package version and the commit it was built from.
const git = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' });
writeFileSync(
  join(dist, 'version.json'),
  JSON.stringify({
    version: JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version,
    commit: git.status === 0 ? git.stdout.trim() : null,
    builtAt: new Date().toISOString(),
  }, null, 2) + '\n',
);
console.log('\nBuilt hub into', dist);

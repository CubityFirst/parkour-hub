# Parkour hub

One site at **https://parkour.cubityfir.st** that serves every version of the
Mirror's Edge-inspired parkour game, each built from the same `prompt.txt` by a
different model:

| Path | Project folder | Model |
| --- | --- | --- |
| `/fable52-low/` … `/fable52-max/`, `/fable52-<effort>-ultracode/` | `../parkour-bench/packages/fable52-*` | Fable 5.2 (low, medium, high, xhigh and max, each with and without Ultracode) |
| `/opus-low/` … `/opus-max/`, `/opus-<effort>-ultracode/` | `../parkour-bench/packages/opus-*` | Opus 5.5 (low, medium, high, xhigh, max; each also with ultracode) |
| `/opus5-low/` … `/opus5-max/`, `/opus5-<effort>-ultracode/` | `../parkour-bench/packages/opus5-*` | Opus 5 (low, medium, high, xhigh, max; each also with ultracode) |
| `/opus56-low/` … `/opus56-max/`, `/opus56-<effort>-ultracode/` | `../parkour-bench/packages/opus56-*` | Opus 5.6 (low, medium, high, xhigh, max; all five also with Ultracode) |
| `/opus48-low/` … `/opus48-max/`, `/opus48-<effort>-ultracode/` | `../parkour-bench/packages/opus48-*` | Opus 4.8 (low, medium, high, xhigh, max; each also with ultracode) |
| `/opus47-low/` … `/opus47-max/` | `../parkour-bench/packages/opus47-*` | Opus 4.7 (low, medium, high, xhigh, max) |
| `/opus46-low/` … `/opus46-max/` | `../parkour-bench/packages/opus46-*` | Opus 4.6 (low, medium, high, max; no xhigh level) |
| `/opus45-low/` … `/opus45-max/` | `../parkour-bench/packages/opus45-*` | Opus 4.5 (low, medium, high, max; no xhigh level) |
| `/sonnet-low/` … `/sonnet-max/`, `/sonnet-<effort>-ultracode/` | `../parkour-bench/packages/sonnet-*` | Sonnet 5.5 (low through max, each with and without Ultracode) |
| `/sonnet5-low/` … `/sonnet5-max/` | `../parkour-bench/packages/sonnet5-*` | Sonnet 5 (low, medium, high, xhigh, max) |
| `/sonnet56-low/` … `/sonnet56-max/`, `/sonnet56-<effort>-ultracode/` | `../parkour-bench/packages/sonnet56-*` | Sonnet 5.6 (low, medium, high, xhigh and max, each with and without Ultracode) |
| `/sonnet46-low/` … `/sonnet46-max/` | `../parkour-bench/packages/sonnet46-*` | Sonnet 4.6 (low, medium, high, max; no xhigh level) |
| `/haiku-low/` … `/haiku-max/`, `/haiku-<effort>-ultracode/` | `../parkour-bench/packages/haiku-*` | Haiku 5.5 (low through max, each with and without Ultracode) |
| `/haiku45/` | `../parkour-bench/packages/haiku45` | Haiku 4.5 (thinking on; no effort levels) |
| `/astra-med/` | `games/prebuilt/astra-med` | Astra (medium), prebuilt |
| `/astra-max/` | `games/prebuilt/astra-max` | Astra (max), prebuilt |
| `/glm-low/`, `/glm-max/` | `../parkour-bench/packages/glm-*` | GLM-5.3-Flash (low, max) |
| `/glm/` | `games/mirrors-edge-glm53-flash-high` | GLM-5.3-Flash (high) |
| `/glm54-max/` | `../parkour-bench/packages/glm54-max` | GLM-5.4 (max) |
| `/qwen/` | `games/mirrors-edge-qwen38-flash-xhigh` | Qwen3.8 Flash (xhigh), unfinished |
| `/qwen38-max-medium/` | `../parkour-bench/packages/qwen38-max-*` | Qwen3.8 Max (medium) |
| `/qwen4-max-xhigh/` | `../parkour-bench/packages/qwen4-max-xhigh` | Qwen4 Max (xhigh) |
| `/qwen4-35b/` | `../parkour-bench/packages/qwen4-35b` | Qwen4 35B-A3B (Pi, Good_Vision, default effort) |
| `/kimi/` | `games/mirrors-edge-kimi-k3-max` | Kimi K3 (max) |
| `/deepseek/` | `games/mirrors-edge-deepseek41-flash-high` | DeepSeek V4.1 Flash (high) |
| `/deepseek41-flash-low/`, `/deepseek41-flash-max/` | `../parkour-bench/packages/deepseek41-flash-{low,max}` | DeepSeek V4.1 Flash (low, max) |
| `/deepseek41-flash-1214-low/`, `/deepseek41-flash-1214-high/`, `/deepseek41-flash-1214-max/` | `../parkour-bench/packages/deepseek41-flash-1214-*` | DeepSeek V4.1 Flash 1214 (low, high, max) |
| `/luna-low/` | `games/mirrors-edge-luna6-low` | GPT-6-Luna (low) |
| `/luna-medium/` | `games/mirrors-edge-luna6-medium` | GPT-6-Luna (medium) |
| `/luna-high/` | `games/mirrors-edge-luna6-high` | GPT-6-Luna (high) |
| `/luna-xhigh/` | `games/mirrors-edge-luna6-xhigh` | GPT-6-Luna (xhigh) |
| `/luna-max/` | `../parkour-bench/packages/luna-max` | GPT-6-Luna (max) |
| `/terra-low/` … `/terra-max/` | `../parkour-bench/packages/terra-*` | GPT-5.6-Terra (low, medium, high, xhigh, max) |
| `/terra61-low/` … `/terra61-max/` | `../parkour-bench/packages/terra61-*` | GPT-6.1-Terra (low, medium, high, xhigh, max) |
| `/kimi-k27-code/` | `../parkour-bench/packages/kimi-k27-code` | Kimi K2.7 Code (no effort setting) |
| `/kimi-k31-pro-max/` | `../parkour-bench/packages/kimi-k31-pro-max` | Kimi K3.1 Pro (max) |
| `/deepseek-v4pro-high/`, `/deepseek-v4pro-max/` | `../parkour-bench/packages/deepseek-v4pro-*` | DeepSeek V4 Pro (high, max) |
| `/minimax-medium/` … `/minimax-max/` | `../parkour-bench/packages/minimax-*` | MiniMax M3.1 Flash (medium, high, xhigh, max) |
| `/nemotron3-ultra-high/`, `/nemotron3-super-medium/`, `/nemotron35-lightning/` | `../parkour-bench/packages/nemotron*` | Nemotron 3 Ultra (high), Nemotron 3 Super (medium), Nemotron 3.5 Lightning (thinking on; partial: crashes on load) |
| `/astra-6-3-low/` … `/astra-6-3-persistent/` | `../parkour-bench/packages/astra-{low,medium,high,xhigh,max,persistent}` | GPT-6.3-Astra (low to max, plus persistent); `/astra-low/` and `/astra-high/` redirect here |
| `/grok-low/` … `/grok-xhigh/` | `../parkour-bench/packages/grok-*` | Grok 4.7 (low, medium, high, xhigh; it has no max) |
| `/gemini4-neon-low/` … `/gemini4-neon-xhigh/` | `../parkour-bench/packages/gemini4-neon-*` | Gemini 4 Neon (low, medium, high, xhigh) |
| `/neon2-low/`, `/neon2-medium/`, `/neon2-high/`, `/neon2-xhigh-r2/` | `../parkour-bench/packages/neon2-*` | Neon 2? (low, medium, high, xhigh): our label for `gemini-4-neon` sessions that knew when Opus 4.7 was released, not a confirmed model |
| `/gemini-helium-low/` … `/gemini-helium-xhigh/` | `../parkour-bench/packages/gemini-helium-*` | Gemini Helium (low, medium, high, xhigh) |

The `../parkour-bench/packages/*` games come from
[parkour-bench](https://github.com/CubityFirst/parkour-bench), which runs the same brief
against each model and effort level and packages the result. Clone it next to this repo:

```bash
git clone https://github.com/CubityFirst/parkour-bench.git
git clone https://github.com/CubityFirst/parkour-hub.git
```

The root `/` is a landing page (`site/index.html`) linking to each game. The original
`/haiku/`, `/sonnet/` and `/opus/` builds (15 October) were replaced by the bench runs: the
worker redirects them to `/haiku-high/`, `/sonnet-high/` and `/opus-high/`, and the old
builds are kept in `../parkour-hub-archive/`. The original Opus source is still in
`games/mirrors-edge-opus-55-high`, but it isn't on the site.

## How it works

- `games.mjs` lists the games (slug, source folder and card text).
- `games/` holds the source folders for the `dir` entries. It also holds
  `mirrors-edge-gemini4-argon-high`, an unfinished Gemini run that isn't on the site.
- `games/prebuilt/` holds finished builds whose source is gone (the two Astra games,
  recovered from the live site on 27 October). `prebuilt` entries are copied in as-is.
- `companies.mjs` maps model names to companies. The landing page has one section per
  company, in that file's order, with jump links at the top. Builds of the same model
  share a card with an effort picker. A new company only needs a line there; an entry
  can also set `company` directly. Unmatched models go under "Other".
- On the landing page, cards are grouped by model family within a company (`lines` in
  `companies.mjs`: every Opus together, every Sonnet together), oldest release first (`releases.mjs`),
  with undated models last. A new family needs adding to `lines`. "Newest models" is the four most
  recent releases, linking to their cards. Cards show the
  build date, number of fix rounds and an "Unfinished" tag (`status: partial`) from the manifest;
  `dir` and `prebuilt` entries have none of these. Verdict notes are never published.
- `mechanics.mjs` says how each build plays: slide type, wall-run lean and whether there is a zipline, read
  from each game's code. Cards, filters and the comparison use it. Anything missing shows as "Not checked",
  and the build lists the slugs that lack data.
- `costs.mjs` holds each build's estimated cost in US dollars: its tokens at public API prices, not what was
  paid. Cards and the comparison show it. A build with no entry shows no cost, and the build lists it.
- Search, the filters and the comparison are a small inline script in `site/index.html` that
  reads the cards themselves. Their state is in the query string (`?q=`, `?effort=`, `?ultracode=1`,
  `?slide=`, `?lean=`, `?zipline=true|false`, `?compare=<slug>,<slug>`), so a view can be
  linked to. The page still works without JavaScript.
- The landing page doesn't use the inspiring game's name or feature names. `reword` in
  `scripts/build.mjs` rewrites one that some blurbs contain, and the build warns about any others.
- `scripts/build.mjs` runs each project's own Vite with `--base /<slug>/` into
  `dist/<slug>/`, then copies `site/` into `dist/` and injects the game cards.
  The game source folders are not modified.
- `worker/index.ts` serves `dist/` through Workers Static Assets and adds cache
  and security headers. Hashed files under `/<slug>/assets/` are cached forever.
- The Worker is named `rooftop-flow`, the name of the original Opus deploy, so it
  keeps the `parkour.cubityfir.st` custom domain.
- `cloudflare.config.ts` holds the Worker settings (name, account, custom domain, assets
  handling, observability) and `wrangler.config.ts` holds the build settings (the `dist/`
  assets directory). Both are read by the `cf` CLI (`cf dev`, `cf build`, `cf deploy`).
  There is no Wrangler config file. Use `npx wrangler` only for account-side commands that
  take `--name rooftop-flow`, such as `deployments list`, `versions view`, `secret list` or `rollback`.

All games share one origin, and several models picked the same localStorage key
names. The build therefore adds a small script to the top of each game's `index.html`
that namespaces its localStorage under `<slug>:`. A game only sees, overwrites and
clears its own saves. This covers `getItem`, `setItem`, `removeItem`, `key`, `length`
and `clear`. Direct property access such as `localStorage.foo` isn't covered:
`terra-low` saves its best time as `localStorage.rooftopBest`, un-namespaced (no other game
uses that key). parkour-bench records such keys as `storageDirect` and fails a package
whose direct key clashes with another's.

## Commands

Each `dir` game folder needs its own `npm install` first (the build uses its local Vite).
Bench packages and `prebuilt` entries are already built and need nothing.

```bash
npm install
npm run build              # build every game and the landing page
node scripts/build.mjs haiku   # rebuild one game (plus the landing page) only
npm run dev                # build, then serve locally with cf dev
npm run deploy             # build, then cf deploy
```

## Adding a game

**From parkour-bench (preferred):** run `node scripts/ingest.mjs ../parkour-bench/packages/<slug>`,
then `node scripts/build.mjs <slug>`. Ingest checks the package (verified, not failed,
no localStorage key clash with other packages) and adds or replaces a
`{ slug, pkg }` entry in `games.mjs`. The build copies the package's prebuilt `dist/` and
`thumbnail.webp`, and takes the card's family, effort, title and blurb from its
`manifest.json`. Any of those fields set on the entry override the manifest.

**From a source folder:** add an entry to `games.mjs`, and optionally a 640x360 `site/shots/<slug>.webp`
thumbnail, then rebuild. The landing page's counts, newest models and filters follow
`games.mjs` and the manifests.

**Either way,** add the game's slide type, wall lean and zipline to `mechanics.mjs`, keyed by slug (the
values are explained at the top of that file). The build lists any slug without them.
Add its estimated cost to `costs.mjs` too, if the run's token use is known.

Games with the same `model` share one landing-page card, with an effort picker
(low, medium, high, xhigh, max) that switches its screenshot, text and Play link.
The card starts on the highest effort. Give every build in a family its own `effort`.
To build only the landing page, pass a slug that matches no game, e.g.
`node scripts/build.mjs landing`.

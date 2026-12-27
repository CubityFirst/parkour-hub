// The games bundled into the hub, served at https://parkour.cubityfir.st/<slug>/.
// `dir` entries are built from their project folder; `pkg` entries are parkour-bench
// packages (added with scripts/ingest.mjs) whose card text comes from their manifest;
// `prebuilt` entries are finished builds copied in as-is.
export const games = [
  // The original /opus/ build (15 October, source in games/mirrors-edge-opus-55-high) was
  // replaced by the bench runs; the worker redirects /opus/ to /opus-high/, and the old
  // build is in ../parkour-hub-archive.
  // The original /sonnet/ build (15 October) was replaced by the bench runs; the worker
  // redirects /sonnet/ to /sonnet-high/, and the old build is in ../parkour-hub-archive.
  {
    slug: 'sonnet-low',
    pkg: '../parkour-bench/packages/sonnet-low',
  },
  // The original /haiku/ build (15 October) was replaced by the bench runs below; the
  // worker redirects /haiku/ to /haiku-high/, and the old build is in ../parkour-hub-archive.
  {
    slug: 'haiku-low',
    pkg: '../parkour-bench/packages/haiku-low',
  },
  // The Astra source folders (../mirrors-edge2-astra-med, ../mirrors-edge3-astra-max) are
  // gone; these builds were recovered from the live site on 27 October.
  {
    slug: 'astra-med',
    prebuilt: 'games/prebuilt/astra-med',
    model: 'Astra',
    effort: 'medium',
    title: 'ASTRA',
    blurb: 'A 720 m route in six sections, from First Light to Home Straight.',
  },
  {
    slug: 'astra-max',
    prebuilt: 'games/prebuilt/astra-max',
    model: 'Astra',
    effort: 'max',
    title: 'ASTRAMAX',
    blurb: 'The Highline: a 750 m, six-sector course. A clean run is about 61 seconds.',
  },
  {
    slug: 'glm',
    dir: 'games/mirrors-edge-glm53-flash-high',
    model: 'GLM-5.3-Flash',
    effort: 'high',
    title: 'Rooftop Flow',
    blurb: 'A 200 m route in six sections, with a 12 m gap you can only cross by wall-running.',
  },
  {
    slug: 'qwen',
    dir: 'games/mirrors-edge-qwen38-flash-xhigh',
    model: 'Qwen3.8 Flash',
    effort: 'xhigh',
    title: 'Rooftop Flow',
    blurb: 'A one-minute run across the white city. Unfinished: cut off twice by provider errors.',
  },
  {
    slug: 'kimi',
    dir: 'games/mirrors-edge-kimi-k3-max',
    model: 'Kimi K3',
    effort: 'max',
    title: 'Rooftop Flow',
    blurb: 'Six sections and about 230 m of rooftops, including a 10.5 m wall-run gap.',
  },
  {
    slug: 'deepseek',
    dir: 'games/mirrors-edge-deepseek41-flash-high',
    model: 'DeepSeek V4.1 Flash',
    effort: 'high',
    title: 'Rooftop Flow',
    blurb: 'City Route 01: six sections from Warm Up to Final Sprint, with a flow meter.',
  },
  {
    slug: 'luna-low',
    dir: 'games/mirrors-edge-luna6-low',
    model: 'GPT-6-Luna',
    effort: 'low',
    title: 'Rooftop Flow',
    blurb: 'City Transit Route 07: a compact one-file build with a live speed readout.',
  },
  {
    slug: 'luna-medium',
    dir: 'games/mirrors-edge-luna6-medium',
    model: 'GPT-6-Luna',
    effort: 'medium',
    title: 'Rooftop Flow',
    blurb: 'A 300 m rooftop course with a wall-run section, checkpoints and a saved best time.',
  },
  {
    slug: 'luna-high',
    dir: 'games/mirrors-edge-luna6-high',
    model: 'GPT-6-Luna',
    effort: 'high',
    title: 'SKYLINE',
    blurb: 'A six-section route with wall-runs, vaults and the only zipline in the hub.',
  },
  {
    slug: 'luna-xhigh',
    dir: 'games/mirrors-edge-luna6-xhigh',
    model: 'GPT-6-Luna',
    effort: 'xhigh',
    title: 'Rooftop Flow',
    blurb: 'City Runner: wall-runs, ledge recovery and checkpoints, with synthesised audio.',
  },
  {
    slug: 'luna-max',
    pkg: '../parkour-bench/packages/luna-max',
  },
  {
    slug: 'haiku-medium',
    pkg: '../parkour-bench/packages/haiku-medium',
  },
  {
    slug: 'haiku-high',
    pkg: '../parkour-bench/packages/haiku-high',
  },
  {
    slug: 'haiku-xhigh',
    pkg: '../parkour-bench/packages/haiku-xhigh',
  },
  {
    slug: 'haiku-max',
    pkg: '../parkour-bench/packages/haiku-max',
  },
  {
    slug: 'sonnet-medium',
    pkg: '../parkour-bench/packages/sonnet-medium',
  },
  {
    slug: 'sonnet-high',
    pkg: '../parkour-bench/packages/sonnet-high',
  },
  {
    slug: 'terra-low',
    pkg: '../parkour-bench/packages/terra-low',
  },
  {
    slug: 'terra-medium',
    pkg: '../parkour-bench/packages/terra-medium',
  },
  {
    slug: 'terra-high',
    pkg: '../parkour-bench/packages/terra-high',
  },
  {
    slug: 'terra-xhigh',
    pkg: '../parkour-bench/packages/terra-xhigh',
  },
  {
    slug: 'terra-max',
    pkg: '../parkour-bench/packages/terra-max',
  },
  {
    slug: 'grok-low',
    pkg: '../parkour-bench/packages/grok-low',
  },
  {
    slug: 'grok-medium',
    pkg: '../parkour-bench/packages/grok-medium',
  },
  {
    slug: 'grok-high',
    pkg: '../parkour-bench/packages/grok-high',
  },
  {
    slug: 'grok-xhigh',
    pkg: '../parkour-bench/packages/grok-xhigh',
  },
  {
    slug: 'sonnet-xhigh',
    pkg: '../parkour-bench/packages/sonnet-xhigh',
  },
  {
    slug: 'sonnet-max',
    pkg: '../parkour-bench/packages/sonnet-max',
  },
  {
    slug: 'terra61-high',
    pkg: '../parkour-bench/packages/terra61-high',
  },
  {
    slug: 'terra61-low',
    pkg: '../parkour-bench/packages/terra61-low',
  },
  {
    slug: 'terra61-xhigh',
    pkg: '../parkour-bench/packages/terra61-xhigh',
  },
  {
    slug: 'glm-low',
    pkg: '../parkour-bench/packages/glm-low',
  },
  {
    slug: 'terra61-medium',
    pkg: '../parkour-bench/packages/terra61-medium',
  },
  {
    slug: 'opus-low',
    pkg: '../parkour-bench/packages/opus-low',
  },
  {
    slug: 'terra61-max',
    pkg: '../parkour-bench/packages/terra61-max',
  },
  {
    slug: 'glm-max',
    pkg: '../parkour-bench/packages/glm-max',
  },
  {
    slug: 'opus-medium',
    pkg: '../parkour-bench/packages/opus-medium',
  },
  {
    slug: 'opus-max',
    pkg: '../parkour-bench/packages/opus-max',
  },
  {
    slug: 'opus-xhigh',
    pkg: '../parkour-bench/packages/opus-xhigh',
  },
  {
    slug: 'opus-high',
    pkg: '../parkour-bench/packages/opus-high',
  },
  {
    slug: 'minimax-xhigh',
    pkg: '../parkour-bench/packages/minimax-xhigh',
  },
  {
    slug: 'minimax-max',
    pkg: '../parkour-bench/packages/minimax-max',
  },
  {
    slug: 'deepseek-v4pro-high',
    pkg: '../parkour-bench/packages/deepseek-v4pro-high',
  },
  {
    slug: 'kimi-k27-code',
    pkg: '../parkour-bench/packages/kimi-k27-code',
  },
  {
    slug: 'minimax-high',
    pkg: '../parkour-bench/packages/minimax-high',
  },
  {
    slug: 'minimax-medium',
    pkg: '../parkour-bench/packages/minimax-medium',
  },
  // GPT-6.3-Astra bench runs are served at astra-6-3-<effort>, so they can't be confused with
  // the older prebuilt astra-med/astra-max. Their bench package slugs stay astra-<effort>:
  // after re-running scripts/ingest.mjs on one, rename the entry it adds. The worker
  // redirects the first links, /astra-low/ and /astra-high/.
  // astra-6-3-medium saves through direct localStorage properties (skyBest, skyMotion,
  // skySens), which the per-game isolation can't namespace; no other game uses those keys.
  {
    slug: 'astra-6-3-low',
    pkg: '../parkour-bench/packages/astra-low',
  },
  {
    slug: 'astra-6-3-medium',
    pkg: '../parkour-bench/packages/astra-medium',
  },
  {
    slug: 'astra-6-3-high',
    pkg: '../parkour-bench/packages/astra-high',
  },
  {
    slug: 'astra-6-3-xhigh',
    pkg: '../parkour-bench/packages/astra-xhigh',
  },
  {
    slug: 'astra-6-3-max',
    pkg: '../parkour-bench/packages/astra-max',
  },
  // Run by the user in Codex's persistent mode (about an hour), supplied as a zip.
  {
    slug: 'astra-6-3-persistent',
    pkg: '../parkour-bench/packages/astra-persistent',
  },
  {
    slug: 'sonnet5-low',
    pkg: '../parkour-bench/packages/sonnet5-low',
  },
  {
    slug: 'sonnet5-medium',
    pkg: '../parkour-bench/packages/sonnet5-medium',
  },
  {
    slug: 'sonnet5-high',
    pkg: '../parkour-bench/packages/sonnet5-high',
  },
  {
    slug: 'sonnet5-xhigh',
    pkg: '../parkour-bench/packages/sonnet5-xhigh',
  },
  {
    slug: 'sonnet5-max',
    pkg: '../parkour-bench/packages/sonnet5-max',
  },
  {
    slug: 'opus5-low',
    pkg: '../parkour-bench/packages/opus5-low',
  },
  {
    slug: 'opus5-medium',
    pkg: '../parkour-bench/packages/opus5-medium',
  },
  {
    slug: 'opus5-high',
    pkg: '../parkour-bench/packages/opus5-high',
  },
  {
    slug: 'opus5-xhigh',
    pkg: '../parkour-bench/packages/opus5-xhigh',
  },
  {
    slug: 'opus5-max',
    pkg: '../parkour-bench/packages/opus5-max',
  },
  {
    slug: 'sonnet46-low',
    pkg: '../parkour-bench/packages/sonnet46-low',
  },
  {
    slug: 'sonnet46-medium',
    pkg: '../parkour-bench/packages/sonnet46-medium',
  },
  {
    slug: 'sonnet46-high',
    pkg: '../parkour-bench/packages/sonnet46-high',
  },
  {
    slug: 'sonnet46-max',
    pkg: '../parkour-bench/packages/sonnet46-max',
  },
  {
    slug: 'opus47-low',
    pkg: '../parkour-bench/packages/opus47-low',
  },
  {
    slug: 'opus47-medium',
    pkg: '../parkour-bench/packages/opus47-medium',
  },
  {
    slug: 'opus47-high',
    pkg: '../parkour-bench/packages/opus47-high',
  },
  {
    slug: 'opus47-xhigh',
    pkg: '../parkour-bench/packages/opus47-xhigh',
  },
  {
    slug: 'opus47-max',
    pkg: '../parkour-bench/packages/opus47-max',
  },
  {
    slug: 'opus46-low',
    pkg: '../parkour-bench/packages/opus46-low',
  },
  {
    slug: 'opus46-medium',
    pkg: '../parkour-bench/packages/opus46-medium',
  },
  {
    slug: 'opus46-high',
    pkg: '../parkour-bench/packages/opus46-high',
  },
  {
    slug: 'opus46-max',
    pkg: '../parkour-bench/packages/opus46-max',
  },
  {
    slug: 'opus48-low',
    pkg: '../parkour-bench/packages/opus48-low',
  },
  {
    slug: 'opus48-medium',
    pkg: '../parkour-bench/packages/opus48-medium',
  },
  {
    slug: 'opus48-high',
    pkg: '../parkour-bench/packages/opus48-high',
  },
  {
    slug: 'opus48-xhigh',
    pkg: '../parkour-bench/packages/opus48-xhigh',
  },
  {
    slug: 'opus48-max',
    pkg: '../parkour-bench/packages/opus48-max',
  },
  {
    slug: 'qwen38-max-medium',
    pkg: '../parkour-bench/packages/qwen38-max-medium',
  },
  {
    slug: 'opus48-low-ultracode',
    pkg: '../parkour-bench/packages/opus48-low-ultracode',
  },
  {
    slug: 'opus-low-ultracode',
    pkg: '../parkour-bench/packages/opus-low-ultracode',
  },
  {
    slug: 'haiku-low-ultracode',
    pkg: '../parkour-bench/packages/haiku-low-ultracode',
  },
  {
    slug: 'sonnet-low-ultracode',
    pkg: '../parkour-bench/packages/sonnet-low-ultracode',
  },
  {
    slug: 'opus5-low-ultracode',
    pkg: '../parkour-bench/packages/opus5-low-ultracode',
  },
  {
    slug: 'haiku-medium-ultracode',
    pkg: '../parkour-bench/packages/haiku-medium-ultracode',
  },
  {
    slug: 'qwen4-35b',
    pkg: '../parkour-bench/packages/qwen4-35b',
  },
  {
    slug: 'fable52-low-ultracode',
    pkg: '../parkour-bench/packages/fable52-low-ultracode',
  },
  {
    slug: 'haiku-high-ultracode',
    pkg: '../parkour-bench/packages/haiku-high-ultracode',
  },
  {
    slug: 'sonnet-high-ultracode',
    pkg: '../parkour-bench/packages/sonnet-high-ultracode',
  },
  {
    slug: 'sonnet-medium-ultracode',
    pkg: '../parkour-bench/packages/sonnet-medium-ultracode',
  },
  {
    slug: 'haiku-xhigh-ultracode',
    pkg: '../parkour-bench/packages/haiku-xhigh-ultracode',
  },
  {
    slug: 'sonnet-xhigh-ultracode',
    pkg: '../parkour-bench/packages/sonnet-xhigh-ultracode',
  },
  {
    slug: 'haiku-max-ultracode',
    pkg: '../parkour-bench/packages/haiku-max-ultracode',
  },
  {
    slug: 'sonnet-max-ultracode',
    pkg: '../parkour-bench/packages/sonnet-max-ultracode',
  },
  {
    slug: 'gemini4-neon-low',
    pkg: '../parkour-bench/packages/gemini4-neon-low',
  },
  {
    slug: 'gemini4-neon-medium',
    pkg: '../parkour-bench/packages/gemini4-neon-medium',
  },
  {
    slug: 'gemini4-neon-high',
    pkg: '../parkour-bench/packages/gemini4-neon-high',
  },
  {
    slug: 'opus48-medium-ultracode',
    pkg: '../parkour-bench/packages/opus48-medium-ultracode',
  },
  {
    slug: 'gemini4-neon-xhigh',
    pkg: '../parkour-bench/packages/gemini4-neon-xhigh',
  },
  {
    slug: 'deepseek-v4pro-max',
    pkg: '../parkour-bench/packages/deepseek-v4pro-max',
  },
  {
    slug: 'opus48-high-ultracode',
    pkg: '../parkour-bench/packages/opus48-high-ultracode',
  },
  {
    slug: 'deepseek41-flash-low',
    pkg: '../parkour-bench/packages/deepseek41-flash-low',
  },
  {
    slug: 'opus48-xhigh-ultracode',
    pkg: '../parkour-bench/packages/opus48-xhigh-ultracode',
  },
  {
    slug: 'opus5-medium-ultracode',
    pkg: '../parkour-bench/packages/opus5-medium-ultracode',
  },
  {
    slug: 'opus5-high-ultracode',
    pkg: '../parkour-bench/packages/opus5-high-ultracode',
  },
  {
    slug: 'opus5-xhigh-ultracode',
    pkg: '../parkour-bench/packages/opus5-xhigh-ultracode',
  },
  {
    slug: 'deepseek41-flash-max',
    pkg: '../parkour-bench/packages/deepseek41-flash-max',
  },
  {
    slug: 'opus48-max-ultracode',
    pkg: '../parkour-bench/packages/opus48-max-ultracode',
  },
  {
    slug: 'opus5-max-ultracode',
    pkg: '../parkour-bench/packages/opus5-max-ultracode',
  },
  {
    slug: 'opus-medium-ultracode',
    pkg: '../parkour-bench/packages/opus-medium-ultracode',
  },
  {
    slug: 'opus-high-ultracode',
    pkg: '../parkour-bench/packages/opus-high-ultracode',
  },
  {
    slug: 'opus-xhigh-ultracode',
    pkg: '../parkour-bench/packages/opus-xhigh-ultracode',
  },
  {
    slug: 'kimi-k31-pro-max',
    pkg: '../parkour-bench/packages/kimi-k31-pro-max',
  },
  {
    slug: 'opus-max-ultracode',
    pkg: '../parkour-bench/packages/opus-max-ultracode',
  },
  {
    slug: 'deepseek41-flash-1214-max',
    pkg: '../parkour-bench/packages/deepseek41-flash-1214-max',
  },
  {
    slug: 'deepseek41-flash-1214-low',
    pkg: '../parkour-bench/packages/deepseek41-flash-1214-low',
  },
  {
    slug: 'deepseek41-flash-1214-high',
    pkg: '../parkour-bench/packages/deepseek41-flash-1214-high',
  },
  {
    slug: 'nemotron3-super-medium',
    pkg: '../parkour-bench/packages/nemotron3-super-medium',
  },
  {
    slug: 'nemotron3-ultra-high',
    pkg: '../parkour-bench/packages/nemotron3-ultra-high',
  },
  {
    slug: 'nemotron35-lightning',
    pkg: '../parkour-bench/packages/nemotron35-lightning',
  },
  {
    slug: 'glm54-max',
    pkg: '../parkour-bench/packages/glm54-max',
  },
  {
    slug: 'qwen4-max-xhigh',
    pkg: '../parkour-bench/packages/qwen4-max-xhigh',
  },
  {
    slug: 'fable52-medium-ultracode',
    pkg: '../parkour-bench/packages/fable52-medium-ultracode',
  },
  {
    slug: 'fable52-high-ultracode',
    pkg: '../parkour-bench/packages/fable52-high-ultracode',
  },
  {
    slug: 'gemini-helium-low',
    pkg: '../parkour-bench/packages/gemini-helium-low',
  },
  {
    slug: 'gemini-helium-medium',
    pkg: '../parkour-bench/packages/gemini-helium-medium',
  },
  {
    slug: 'gemini-helium-high',
    pkg: '../parkour-bench/packages/gemini-helium-high',
  },
  {
    slug: 'gemini-helium-xhigh',
    pkg: '../parkour-bench/packages/gemini-helium-xhigh',
  },
  {
    slug: 'sonnet56-low',
    pkg: '../parkour-bench/packages/sonnet56-low',
  },
  {
    slug: 'opus56-low',
    pkg: '../parkour-bench/packages/opus56-low',
  },
  {
    slug: 'sonnet56-medium',
    pkg: '../parkour-bench/packages/sonnet56-medium',
  },
  {
    slug: 'opus56-medium',
    pkg: '../parkour-bench/packages/opus56-medium',
  },
  {
    slug: 'opus56-high',
    pkg: '../parkour-bench/packages/opus56-high',
  },
  {
    slug: 'sonnet56-high',
    pkg: '../parkour-bench/packages/sonnet56-high',
  },
  {
    slug: 'opus56-low-ultracode',
    pkg: '../parkour-bench/packages/opus56-low-ultracode',
  },
  {
    slug: 'sonnet56-xhigh',
    pkg: '../parkour-bench/packages/sonnet56-xhigh',
  },
  {
    slug: 'sonnet56-max',
    pkg: '../parkour-bench/packages/sonnet56-max',
  },
  {
    slug: 'sonnet56-low-ultracode',
    pkg: '../parkour-bench/packages/sonnet56-low-ultracode',
  },
  {
    slug: 'opus56-xhigh',
    pkg: '../parkour-bench/packages/opus56-xhigh',
  },
  {
    slug: 'sonnet56-medium-ultracode',
    pkg: '../parkour-bench/packages/sonnet56-medium-ultracode',
  },
  {
    slug: 'opus56-medium-ultracode',
    pkg: '../parkour-bench/packages/opus56-medium-ultracode',
  },
  {
    slug: 'opus56-max',
    pkg: '../parkour-bench/packages/opus56-max',
  },
  {
    slug: 'opus56-high-ultracode',
    pkg: '../parkour-bench/packages/opus56-high-ultracode',
  },
  {
    slug: 'sonnet56-high-ultracode',
    pkg: '../parkour-bench/packages/sonnet56-high-ultracode',
  },
  {
    slug: 'sonnet56-xhigh-ultracode',
    pkg: '../parkour-bench/packages/sonnet56-xhigh-ultracode',
  },
  {
    slug: 'opus56-xhigh-ultracode',
    pkg: '../parkour-bench/packages/opus56-xhigh-ultracode',
  },
  {
    slug: 'opus56-max-ultracode',
    pkg: '../parkour-bench/packages/opus56-max-ultracode',
  },
  {
    slug: 'fable52-low',
    pkg: '../parkour-bench/packages/fable52-low',
  },
  {
    slug: 'fable52-medium',
    pkg: '../parkour-bench/packages/fable52-medium',
  },
  {
    slug: 'opus45-low',
    pkg: '../parkour-bench/packages/opus45-low',
  },
  {
    slug: 'opus45-high',
    pkg: '../parkour-bench/packages/opus45-high',
  },
  {
    slug: 'haiku45',
    pkg: '../parkour-bench/packages/haiku45',
  },
  {
    slug: 'opus45-medium',
    pkg: '../parkour-bench/packages/opus45-medium',
  },
  {
    slug: 'opus45-max',
    pkg: '../parkour-bench/packages/opus45-max',
  },
  {
    slug: 'fable52-high',
    pkg: '../parkour-bench/packages/fable52-high',
  },
  {
    slug: 'fable52-xhigh-ultracode',
    pkg: '../parkour-bench/packages/fable52-xhigh-ultracode',
  },
  {
    slug: 'fable52-xhigh',
    pkg: '../parkour-bench/packages/fable52-xhigh',
  },
  {
    slug: 'fable52-max',
    pkg: '../parkour-bench/packages/fable52-max',
  },
  {
    slug: 'sonnet56-max-ultracode',
    pkg: '../parkour-bench/packages/sonnet56-max-ultracode',
  },
  {
    slug: 'fable52-max-ultracode',
    pkg: '../parkour-bench/packages/fable52-max-ultracode',
  },
  {
    slug: 'neon2-low',
    pkg: '../parkour-bench/packages/neon2-low',
  },
  {
    slug: 'neon2-medium',
    pkg: '../parkour-bench/packages/neon2-medium',
  },
  {
    slug: 'neon2-high',
    pkg: '../parkour-bench/packages/neon2-high',
  },
  {
    slug: 'neon2-xhigh-r2',
    pkg: '../parkour-bench/packages/neon2-xhigh-r2',
  },
];

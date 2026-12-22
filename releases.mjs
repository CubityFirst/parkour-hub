// When each model became publicly available (API or the vendor's app, whichever came first),
// keyed by the family name shown on its card. The landing page's release timeline is drawn
// from this; a family missing here is left off the timeline. `date` is YYYY-MM-DD, or YYYY-MM
// when only the month is known. Where a limited preview came first, this is the public date.
// When the games used a dated snapshot (DeepSeek's 0813, 1017...), `version` names it, the
// timeline label shows it, and `date` is when that snapshot shipped, not the family's first release.
export const releases = {
  // Anthropic
  'Haiku 4.5': { date: '2025-10-15', source: 'https://www.anthropic.com/news/claude-haiku-4-5' },
  'Opus 4.5': { date: '2025-11-24', source: 'https://www.anthropic.com/news/claude-opus-4-5' },
  'Opus 4.6': { date: '2026-02-05', source: 'https://www.anthropic.com/news/claude-opus-4-6' },
  'Sonnet 4.6': { date: '2026-02-17', source: 'https://en.wikipedia.org/wiki/Claude_(language_model)' },
  'Opus 4.7': { date: '2026-04-16', source: 'https://www.anthropic.com/news/claude-opus-4-7' },
  'Opus 4.8': { date: '2026-05-28', source: 'https://techcrunch.com/2026/05/28/anthropic-releases-opus-4-8-with-new-dynamic-workflow-tool/' },
  'Sonnet 5': { date: '2026-06-30', source: 'https://www.anthropic.com/news/claude-sonnet-5' },
  'Opus 5': { date: '2026-07-24', source: 'https://www.anthropic.com/news/claude-opus-5' },
  'Opus 5.5': { date: '2026-09-22', source: 'https://www.anthropic.com/claude-opus-5-5' },
  'Sonnet 5.5': { date: '2026-09-28', source: 'https://www.anthropic.com/claude-sonnet-5-5' },
  'Sonnet 5.6': { date: '2026-12-21', source: 'https://9to5mac.com/2026/12/21/claude-opus-5-6-sonnet-5-6/' },
  'Opus 5.6': { date: '2026-12-21', source: 'https://9to5mac.com/2026/12/21/claude-opus-5-6-sonnet-5-6/' },
  'Haiku 5.5': { date: '2026-10-07', source: 'https://www.anthropic.com/claude-haiku-5-5' },
  'Fable 5.2': { date: '2026-11-09', source: 'https://www.macrumors.com/2026/11/09/anthropic-launches-claude-fable-5-2/' },
  // OpenAI. The early "Astra" builds predate GPT-6.2 Astra, so they're taken to be GPT-6 Astra.
  'GPT-5.6-Terra': { date: '2026-07-09', source: 'https://www.engadget.com/2210308/openai-rolls-out-gpt5-6-july-9/' },
  Astra: { date: '2026-09-04', source: 'https://en.wikipedia.org/wiki/GPT-6' },
  'GPT-6-Luna': { date: '2026-09-22', source: 'https://artificialanalysis.ai/models/releases/gpt-6-luna' },
  'GPT-6.1-Terra': { date: '2026-10-26', source: 'https://x.com/OpenAI/status/2114780720170164735' },
  'GPT-6.3-Astra': { date: '2026-12-11', source: 'https://www.macrumors.com/2026/12/11/openai-gpt-6-3-astra/' },
  // Google
  'Gemini 4 Neon': { date: '2026-11-18', source: 'https://www.meshy.ai/blog/gemini-4-neon-release' },
  'Gemini Helium': { date: '2026-12-18', source: 'https://docs.cloud.google.com/gemini/platform/models/gemini/helium' },
  // xAI
  'Grok 4.7': { date: '2026-09-21', source: 'https://decrypt.co/378824' },
  // DeepSeek. V4 Pro first shipped 2026-04-24; the 0813 build replaced it in DeepSeek's API on 2026-08-13,
  // so the October V4 Pro run (OpenCode Go) and the pinned deepseek-v4-pro-0813 runs are 0813.
  // V4.1 Flash first shipped 2026-09-10; the 1017 build followed on 2026-10-17, and the V4.1 Flash
  // games (hand-built around 2026-10-20, then OpenCode Go, which labels the model "1017") are 1017.
  'DeepSeek V4 Pro': { date: '2026-08-13', version: '0813', source: 'https://en.wikipedia.org/wiki/DeepSeek_(chatbot)' },
  'DeepSeek V4.1 Flash': { date: '2026-10-17', version: '1017', source: 'https://api-docs.deepseek.com/news/news260910/' },
  // OpenCode Go serves 1214 under the same model id the 1017 runs used; games built from 2026-12-15 are 1214 and get their own family.
  'DeepSeek V4.1 Flash 1214': { date: '2026-12-14', source: 'https://venturebeat.com/technology/deepseek-v4-1-flash-1214-arrives-as-open-weights-under-mit-license-with-autonomous-desktop-control' },
  // Moonshot AI
  'Kimi K2.7 Code': { date: '2026-06-12', source: 'https://www.digitalapplied.com/blog/kimi-k2-7-code-release-open-source-coding-model' },
  'Kimi K3': { date: '2026-07-16', source: 'https://aiseoshift.com/blog/moonshot-ai-kimi-k3-launch/' },
  'Kimi K3.1 Pro': { date: '2026-10-23', source: 'https://thenextweb.com/news/moonshot-kimi-k3-1-pro-open-weight-cyber' },
  // Z.ai
  'GLM-5.3-Flash': { date: '2026-08-26', source: 'https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/amp/' },
  'GLM-5.4': { date: '2026-11-23', source: 'https://en.wikipedia.org/wiki/GLM_(AI)' },
  // Alibaba
  'Qwen3.8 Max': { date: '2026-08-03', source: 'https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max' },
  'Qwen3.8 Flash': { date: '2026-08-27', source: 'https://www.alizila.com/alibaba-releases-qwen3-8-flash-with-innovative-model-architecture-delivering-optimal-price-performance/' },
  'Qwen4 Max': { date: '2026-11-16', source: 'https://casrai.org/news/alibaba-qwen4-max-general-release-million-token-context-2026' },
  'Qwen4 35B-A3B': { date: '2026-12-03', source: 'https://cellcog.ai/blog/qwen4-35b-a3b/' },
  // MiniMax
  'MiniMax M3.1 Flash': { date: '2026-10-19', source: 'https://gigazine.net/gsc_news/en/20261020-minimax-m3-1-flash/' },
  // NVIDIA
  'Nemotron 3 Super': { date: '2026-03-11', source: 'https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-BF16' },
  'Nemotron 3 Ultra': { date: '2026-06-04', source: 'https://build.nvidia.com/nvidia/nemotron-3-ultra-550b-a55b/modelcard' },
  'Nemotron 3.5 Lightning': { date: '2026-08-11', source: 'https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16' },
};

// Which company makes each model, by model/family name. The landing page groups cards into
// one section per company, in this order. A games.mjs entry can set `company` to override.
// Names are matched as a prefix not followed by a letter, so "Qwen3.8" and "GLM-5.3" match
// but "Grokky" wouldn't (\b fails between "Qwen" and "3").
// `lines` names a company's model families (Opus, Sonnet...), found anywhere in the model name, so the
// page can keep each family's versions together. A model that fits none of them gets its own group.
const prefix = (...names) => new RegExp(`^(?:${names.join('|')})(?![a-z])`, 'i');
export const companies = [
  { name: 'Anthropic', match: prefix('Claude', 'Opus', 'Sonnet', 'Haiku', 'Fable'), lines: ['Opus', 'Sonnet', 'Haiku', 'Fable'] },
  { name: 'OpenAI', match: prefix('GPT', 'Astra', 'Codex'), lines: ['Astra', 'Sol', 'Terra', 'Luna', 'Codex'] },
  { name: 'Google', match: prefix('Gemini', 'Neon') },
  { name: 'xAI', match: prefix('Grok') },
  { name: 'DeepSeek', match: prefix('DeepSeek'), lines: ['Flash', 'Pro'] },
  { name: 'Moonshot AI', match: prefix('Kimi') },
  { name: 'Z.ai', match: prefix('GLM') },
  { name: 'Alibaba', match: prefix('Qwen'), lines: ['Max', 'Flash', '35B'] },
  { name: 'MiniMax', match: prefix('MiniMax') },
  { name: 'NVIDIA', match: prefix('Nemotron') },
];
export const OTHER = 'Other';

// The model's family within its company, or undefined when the company has no `lines`.
export function lineOf(game) {
  const lines = companies.find((c) => c.name === companyOf(game))?.lines;
  return lines && (lines.find((l) => new RegExp(`(?<![a-z0-9])${l}(?![a-z0-9])`, 'i').test(game.model)) ?? game.model);
}

export function companyOf(game) {
  if (game.company) return game.company;
  return companies.find((c) => c.match.test(game.model))?.name ?? OTHER;
}

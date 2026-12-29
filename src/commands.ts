import { works } from './content';

// The island understands a few plain sentences, the way Say does in the browser: one sentence → one safe action.
export type Intent =
  | { kind: 'open'; id: string }
  | { kind: 'go'; to: 'top' | 'built' | 'now' | 'write' }
  | { kind: 'link'; href: string }
  | { kind: 'close' }
  | { kind: 'help' }
  | { kind: 'unknown' };

const aliases: Record<string, string[]> = {
  say: ['say', 'clible', 'voice', 'extension', 'speak'],
  act: ['act', 'model', 'small model', 'ai model'],
  duet: ['awe', 'awe.land', 'awe dot land', 'aweland', 'duet', 'world', 'couple', 'couples', '3d'],
  eva: ['eva', '100eva', '100 eva', 'music', 'songs', 'song', 'recommend'],
  pramaan: ['pramaan', 'township', 'housing', 'grade'],
  leafers: ['leafers', 'travel', 'stays', 'tables', 'earth', 'atlas', 'places', 'photos', 'photographs'],
  scale: ['engineering', 'scale', 'tera-marvel', 'tera marvel', 'machines', 'biggest', 'largest'],
  sketch: ['sketch', 'notes', 'study', 'studying', 'exam'],
  radar: ['radar', 'ai news'],
  hush: ['hush', 'chat', 'encrypted', 'secret'],
  logic: ['logic', 'screensaver', 'science', 'black hole'],
};

const has = (s: string, words: string[]) => words.some(w => new RegExp(`(^|\\W)${w.replace('.', '\\.')}(\\W|$)`).test(s));

export function understand(raw: string): Intent {
  const s = raw.toLowerCase().replace(/[’']/g, '').replace(/\s+/g, ' ').trim();
  if (!s) return { kind: 'unknown' };
  if (has(s, ['close', 'dismiss', 'go back', 'back out', 'exit'])) return { kind: 'close' };
  if (has(s, ['help', 'what can you do', 'what can i say', 'commands'])) return { kind: 'help' };
  if (has(s, ['github', 'git hub', 'code', 'repos', 'repositories'])) return { kind: 'link', href: 'https://github.com/srvstav' };
  if (has(s, ['email', 'mail', 'contact', 'write', 'hire', 'talk to'])) return { kind: 'go', to: 'write' };
  if (has(s, ['working on', 'now', 'current', 'next', 'building'])) return { kind: 'go', to: 'now' };
  for (const [id, words] of Object.entries(aliases)) if (has(s, words)) return { kind: 'open', id };
  if (has(s, ['all', 'everything', 'work', 'projects', 'built', 'made', 'show me'])) return { kind: 'go', to: 'built' };
  if (has(s, ['top', 'start', 'home', 'beginning'])) return { kind: 'go', to: 'top' };
  if (has(s, ['play', 'listen'])) return { kind: 'open', id: 'eva' };
  return { kind: 'unknown' };
}

export const nameOf = (id: string) => works.find(w => w.id === id)?.name ?? id;

export const suggestions = ['open awe.land', 'find me music', 'show everything', 'what’s he working on?', 'email him'];

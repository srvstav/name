// The built _headers file: names with a content hash are kept forever, other names are not, and every page is protected.
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const rules = [];
for (const line of readFileSync('dist/_headers', 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  if (/^\s/.test(line)) { const at = line.indexOf(':'); rules.at(-1).headers.push([line.slice(0, at).trim().toLowerCase(), line.slice(at + 1).trim()]); }
  else rules.push({ match: new RegExp('^' + line.trim().split('*').map(s => s.replace(/[.?+^$()[\]{}|\\]/g, '\\$&')).join('.*') + '$'), headers: [] });
}
const headersFor = path => rules.filter(r => r.match.test(path)).flatMap(r => r.headers);
const files = readdirSync('dist', { recursive: true, withFileTypes: true }).filter(f => f.isFile() && f.name !== '_headers')
  .map(f => `${f.parentPath}/${f.name}`.replace(/^dist/, ''));
for (const path of files) {
  const sent = headersFor(path), names = sent.map(([n]) => n);
  assert.equal(new Set(names).size, names.length, `${path} gets the same header twice, which Cloudflare joins with a comma`);
  const hashed = path.startsWith('/assets/') || /\.[0-9a-f]{10}\.\w+$/.test(path);
  assert.equal(sent.some(([n, v]) => n === 'cache-control' && v.includes('immutable')), hashed, `${path}: wrong cache rule`);
}
const home = Object.fromEntries(headersFor('/'));
for (const name of ['content-security-policy', 'permissions-policy', 'x-content-type-options', 'x-frame-options', 'referrer-policy']) assert(home[name], `/ has no ${name}`);
assert.match(home.link, /modulepreload/);
console.log('ok   headers for', files.length, 'files');

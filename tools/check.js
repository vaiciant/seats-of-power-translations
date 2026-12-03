// Checks every translation against lang/en.json: valid JSON, the same keys, and the same {placeholders} in each text.
// Usage: node tools/check.js        (exit code 1 when something is wrong)
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', 'lang');
const LANGS = ['en', 'fr', 'de', 'es', 'it', 'pt-BR', 'nl', 'pl', 'cs', 'hu', 'el', 'uk', 'ru', 'tr', 'id', 'zh-Hans', 'ja', 'ko', 'th'];
const holes = s => (String(s).match(/\{[a-zA-Z]+\}/g) || []).sort().join(',');
const problems = [];
const load = code => {
  try { return JSON.parse(fs.readFileSync(path.join(DIR, code + '.json'), 'utf8')); }
  catch (e) { problems.push(`${code}.json: ${e.code === 'ENOENT' ? 'missing' : 'not valid JSON (' + e.message + ')'}`); return null; }
};
const en = load('en');
if (!en) { console.log(problems.join('\n')); process.exit(1); }
const keys = Object.keys(en);
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.json'))) if (!LANGS.includes(f.slice(0, -5))) problems.push(`${f}: not a language of the game`);
for (const code of LANGS.slice(1)) {
  const t = load(code);
  if (!t) continue;
  for (const k of Object.keys(t)) if (!(k in en)) problems.push(`${code}: unknown key "${k}"`);
  for (const k of keys) {
    if (!(k in t)) { problems.push(`${code}: missing key "${k}"`); continue; }
    if (typeof t[k] !== 'string' || !t[k].trim()) { problems.push(`${code}: "${k}" is empty`); continue; }
    if (holes(t[k]) !== holes(en[k])) problems.push(`${code}: "${k}" must keep the placeholders ${holes(en[k]) || '(none)'}, it has ${holes(t[k]) || '(none)'}`);
  }
}
if (problems.length) { console.log(problems.join('\n') + `\n\n${problems.length} problem(s).`); process.exit(1); }
console.log(`All ${LANGS.length} languages are complete: ${keys.length} texts each, every placeholder in place.`);

// Lists every English string of the dashboard that can be translated.
//   node router/public/i18n/strings.mjs          → JSON template on stdout
//   node router/public/i18n/strings.mjs fr       → only the strings fr.json is missing
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(HERE, '..', 'dashboard.html'), 'utf8');

export function dashboardStrings() {
  const out = new Set();
  const lit = (q) => q.slice(1, -1).replace(/\\'/g, "'");
  // t('…') calls
  for (const m of html.matchAll(/\bt\(('(?:[^'\\]|\\.)*')/g)) out.add(lit(m[1]));
  // data-t / data-tt attributes (static menu)
  for (const m of html.matchAll(/data-tt?="([^"]+)"/g)) out.add(m[1]);
  // tables rendered through t(): strategies, switches, sign-up labels, failure kinds
  const block = (re) => (html.match(re) || [''])[0];
  for (const src of [block(/const STRAT = \{[\s\S]*?\n\};/), block(/const SIGNUP = \{[^\n]*\};/), block(/const KIND = \{[^\n]*\};/)]) {
    for (const m of src.matchAll(/'((?:[^'\\]|\\.)*)'/g)) if (/[A-Z ]/.test(m[1]) && m[1].length > 2) out.add(m[1].replace(/\\'/g, "'"));
  }
  for (const m of html.matchAll(/\$\{SW\('\w+', [^,]+, ('(?:[^'\\]|\\.)*'), ('(?:[^'\\]|\\.)*')\)\}/g)) { out.add(lit(m[1])); out.add(lit(m[2])); }
  return [...out].filter((s) => /[A-Za-z]/.test(s));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const lang = process.argv[2];
  const have = lang ? JSON.parse(fs.readFileSync(path.join(HERE, lang + '.json'), 'utf8')) : {};
  const todo = Object.fromEntries(dashboardStrings().filter((s) => !(s in have)).map((s) => [s, '']));
  process.stdout.write(JSON.stringify(lang ? todo : { _name: '', ...todo }, null, 2) + '\n');
}

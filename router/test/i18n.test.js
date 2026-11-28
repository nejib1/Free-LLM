// Dashboard translations: router/public/i18n/<lang>.json, keyed by the English text.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dashboardStrings } from '../public/i18n/strings.mjs';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'i18n');
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json'));
const strings = new Set(dashboardStrings());
const marks = (s) => [...String(s).matchAll(/\{\w+\}|<\/?[a-z][^>]*>|&\w+;/g)].map((m) => m[0]).sort();

test('the dashboard has translatable strings and at least one translation', () => {
  assert.ok(strings.size > 150);
  assert.ok(files.length >= 1);
});

for (const f of files) {
  test(`i18n/${f}: valid, current, placeholders and tags kept`, () => {
    assert.match(f, /^[a-z]{2}(-[A-Z]{2})?\.json$/, 'file name must be a language code, e.g. fr.json or zh-CN.json');
    const d = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    assert.ok(d._name && typeof d._name === 'string', '_name (native language name) is required');
    for (const [k, v] of Object.entries(d)) {
      if (k === '_name') continue;
      assert.ok(strings.has(k), `"${k}" is no longer in the dashboard: remove or update it`);
      assert.equal(typeof v, 'string');
      if (v === '') continue; // untranslated: the English text is shown
      assert.deepEqual(marks(v), marks(k), `placeholders or HTML differ for "${k}"`);
    }
  });
}

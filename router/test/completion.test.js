// Shell completion: every command the CLI handles must be completable.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { COMMANDS, completionScript, providerSlugs } from '../src/completion.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.join(HERE, '..', 'bin', 'free-llm.js');
const handled = [...fs.readFileSync(BIN, 'utf8').matchAll(/case '([a-z][\w-]*)':/g)].map((m) => m[1]);

test('every subcommand of the CLI is in the completion list', () => {
  assert.ok(handled.length > 15);
  for (const c of handled) assert.ok(COMMANDS[c], `"${c}" is handled by free-llm.js but missing from COMMANDS`);
});

for (const shell of ['bash', 'zsh', 'fish']) {
  test(`free-llm completion ${shell} prints every subcommand`, () => {
    const r = spawnSync(process.execPath, [BIN, 'completion', shell], { encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' } });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout, completionScript(shell));
    for (const c of handled) assert.match(r.stdout, new RegExp(`\\b${c}\\b`), `${c} missing from the ${shell} script`);
    assert.match(r.stdout, /__complete providers/);
  });
}

test('the bash script is valid bash', { skip: spawnSync('bash', ['--version']).status !== 0 }, () => {
  const r = spawnSync('bash', ['-n'], { input: completionScript('bash'), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});

test('unknown shell gives a usage error', () => {
  const r = spawnSync(process.execPath, [BIN, 'completion', 'tcsh'], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /bash\|zsh\|fish/);
});

test('provider slugs come from the bundled snapshot when there is no cache', () => {
  const slugs = providerSlugs('/nonexistent/catalog.json');
  assert.ok(slugs.length > 10);
  assert.ok(slugs.every((s) => /^[\w.-]+$/.test(s)));
});

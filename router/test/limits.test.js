// Retired models and request-size limits (GitHub issue #55): error classification,
// then the real router against a mock provider.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startMock } from './mock-provider.js';
import { classify } from '../src/upstream.js';

const HOME = fs.mkdtempSync(path.join(os.tmpdir(), 'free-llm-limits-'));
process.env.FREE_LLM_HOME = HOME;
process.env.FREE_LLM_NO_ENV_IMPORT = '1';
process.env.HOME = HOME;

let mock;
let base;
let KEY;
let server;

const GAMMA = ['dep1-model', 'dep2-model', 'dep3-model', 'badreq1-model', 'badreq2-model', 'badreq3-model', 'tpm-model', 'sum-model'];

function catalog() {
  const prov = (slug, models) => ({
    slug, name: slug.toUpperCase(), type: 'API', base_url: `http://127.0.0.1:${mock.port}/${slug}/v1`, openai_compatible: true,
    openai_base_url: `http://127.0.0.1:${mock.port}/${slug}/v1`, signup_requirement: 'no', category: 'permanent', free_tier: 'truly_free',
    needs: [], anonymous_key: null, models: models.map((id) => ({ id, name: id, key: id, kind: 'chat', vision: false, context_tokens: 128000 })),
  });
  return { schema_version: 2, generated_at: new Date().toISOString(), providers: [prov('gamma', GAMMA), prov('delta', ['ok-model'])] };
}

async function post(p, body) {
  const r = await fetch(base + p, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${KEY}` }, body: JSON.stringify(body) });
  const text = await r.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: r.status, text, json };
}
const settings = (s) => post('/admin/api/settings', s);
const calls = (model) => mock.calls.filter((c) => c.body?.model === model);
const words = (n) => Array.from({ length: n }, (_, i) => `w${i % 97}`).join(' '); // ≈ n tokens at 4 chars/token

before(async () => {
  mock = await startMock(catalog);
  fs.writeFileSync(path.join(HOME, 'config.json'), JSON.stringify({
    port: 0, catalog: { url: `http://127.0.0.1:${mock.port}/catalog.json`, refresh_hours: 24 },
    first_token_timeout_s: 2, sticky_minutes: 0, strategy: 'order',
  }));
  const { addKey, saveConfig, loadConfig } = await import('../src/config.js');
  const cfg = loadConfig();
  addKey(cfg, 'gamma', 'good');
  addKey(cfg, 'delta', 'good');
  saveConfig(cfg);
  const { startServer } = await import('../src/server.js');
  const started = await startServer({ quiet: true, port: 0 });
  server = started.server;
  KEY = started.cfg.api_key;
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server?.close();
  mock?.server.close();
  setTimeout(() => process.exit(0), 50).unref();
});

// ---------- classification ----------

test('classify: a model the provider retired is "gone", whatever the status', () => {
  const cf = JSON.stringify({ errors: [{ message: 'AiError: Model has been deprecated: @cf/qwen/qwq-32b was deprecated on 2026-11-20. See the model catalog for alternatives', code: 5028 }], success: false });
  const e = classify(410, cf);
  assert.equal(e.kind, 'gone');
  assert.match(e.message, /^AiError: Model has been deprecated/); // Cloudflare's errors[] is unwrapped
  assert.equal(classify(400, cf).kind, 'gone');
  assert.equal(classify(400, JSON.stringify({ error: { message: 'The model `mixtral-8x7b-32768` has been decommissioned and is no longer supported.' } })).kind, 'gone');
  assert.equal(classify(410, '').kind, 'gone');
  // A deprecated *parameter* is not a retired model.
  assert.notEqual(classify(400, JSON.stringify({ error: { message: "model foo: the 'functions' parameter is deprecated, use 'tools'" } })).kind, 'gone');
  assert.equal(classify(404, JSON.stringify({ error: { message: 'The model x does not exist' } })).kind, 'not_found');
});

test('classify: request-size errors carry what is needed to retry smaller', () => {
  const groq = classify(413, JSON.stringify({ error: { message: 'Request too large for model `openai/gpt-oss-120b` in organization `org_1` service tier `on_demand` on tokens per minute (TPM): Limit 8000, Requested 23456, please reduce your message size and try again.' } }));
  assert.equal(groq.kind, 'context');
  assert.equal(groq.requestCap, 8000);
  assert.equal(groq.requested, 23456);
  const cohere = classify(400, JSON.stringify({ message: 'too many tokens: size limit exceeded by 1110 tokens. Try using shorter or fewer inputs.' }));
  assert.equal(cohere.kind, 'context');
  assert.equal(cohere.exceededBy, 1110);
});

test('classify: "no endpoints that support tool use" only rules out tool requests', () => {
  const body = JSON.stringify({ error: { message: 'No endpoints found that support tool use. To learn more about provider routing, visit: https://openrouter.ai/docs/provider-routing', code: 404 } });
  assert.equal(classify(404, body, null, { hasTools: true }).kind, 'no_tools');
  assert.equal(classify(404, body, null, { hasTools: false }).kind, 'not_found');
});

// ---------- routing ----------

test('three retired models on one provider do not stop the request; they are not retried', async () => {
  await settings({ chain: ['gamma/dep1-model', 'gamma/dep2-model', 'gamma/dep3-model', 'delta/ok-model'] });
  const r = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'hi' }] });
  assert.equal(r.status, 200, r.text);
  assert.equal(r.json.choices[0].message.content, 'Hello from ok-model');
  for (const m of ['dep1-model', 'dep2-model', 'dep3-model']) assert.equal(calls(m).length, 1, `${m}: no strict-mode retry for a retired model`);
  const again = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'hi again' }] });
  assert.equal(again.status, 200);
  for (const m of ['dep1-model', 'dep2-model', 'dep3-model']) assert.equal(calls(m).length, 1, `${m} is parked after "deprecated"`);
  const view = await fetch(base + '/admin/api/models', { headers: { authorization: `Bearer ${KEY}` } }).then((x) => x.json());
  const dep = view.models.find((x) => x.model === 'dep1-model');
  assert.match(String(dep?.status), /retired by the provider/, 'the dashboard says why');
});

test('three 400s from the same provider are not "the request": other providers still get it', async () => {
  await settings({ chain: ['gamma/badreq1-model', 'gamma/badreq2-model', 'gamma/badreq3-model', 'delta/ok-model'] });
  const r = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'hello' }] });
  assert.equal(r.status, 200, r.text);
  assert.equal(r.json.choices[0].message.content, 'Hello from ok-model');
});

test('per-request token cap: retried with a smaller max_tokens when the prompt fits', async () => {
  await settings({ chain: ['gamma/tpm-model', 'delta/ok-model'] });
  const before = calls('tpm-model').length;
  const r = await post('/v1/chat/completions', { model: 'auto', max_tokens: 32000, messages: [{ role: 'user', content: words(1500) }] });
  assert.equal(r.status, 200, r.text);
  assert.match(r.json.choices[0].message.content, /^Hello from tpm-model \(max_tokens \d+\)/);
  const mine = calls('tpm-model').slice(before);
  assert.equal(mine.length, 2);
  assert.equal(mine[0].body.max_tokens, 32000);
  assert.ok(mine[1].body.max_tokens < 8000 && mine[1].body.max_tokens >= 512, `retried with ${mine[1].body.max_tokens}`);
});

test('per-request token cap: a prompt too big fails over, and is not sent there again', async () => {
  await settings({ chain: ['gamma/tpm-model', 'delta/ok-model'] });
  const big = { model: 'auto', max_tokens: 4000, messages: [{ role: 'user', content: words(12000) }] };
  const n0 = calls('tpm-model').length;
  const r = await post('/v1/chat/completions', big);
  assert.equal(r.status, 200, r.text);
  assert.equal(r.json.choices[0].message.content, 'Hello from ok-model');
  assert.equal(calls('tpm-model').length, n0 + 1, 'no pointless smaller retry: the prompt alone is over the cap');
  const r2 = await post('/v1/chat/completions', big);
  assert.equal(r2.json.choices[0].message.content, 'Hello from ok-model');
  assert.equal(calls('tpm-model').length, n0 + 1, 'learned: this size is not sent to tpm-model again');
  const small = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'short' }] });
  assert.match(small.json.choices[0].message.content, /^Hello from tpm-model/, 'small requests still go there');
});

test('window counted as prompt + max_tokens (no numbers in the error): retried with max_tokens 4096', async () => {
  await settings({ chain: ['gamma/sum-model', 'delta/ok-model'] });
  const r = await post('/v1/chat/completions', { model: 'auto', max_tokens: 32000, messages: [{ role: 'user', content: 'write a lot' }] });
  assert.equal(r.status, 200, r.text);
  assert.equal(r.json.choices[0].message.content, 'Hello from sum-model (max_tokens 4096)');
});

test('when only too-small models are left, the error says why and how big the request is', async () => {
  await settings({ fallback_to_auto: false });
  try {
    const r = await post('/v1/chat/completions', { model: 'gamma/tpm-model', max_tokens: 4000, messages: [{ role: 'user', content: words(12000) }] });
    assert.equal(r.status, 503, r.text);
    assert.match(r.json.error.message, /\(gamma: 1× request too large for this key\)/);
    assert.match(r.json.error.message, /about \d+k tokens/);
  } finally {
    await settings({ fallback_to_auto: true });
  }
});

test('all attempts failing: the error lists what was not tried and why', async () => {
  await settings({ chain: ['gamma/badreq1-model'] });
  await post('/admin/api/models/toggle', { provider: 'delta', model: 'ok-model', enabled: false });
  await post('/admin/api/models/toggle', { provider: 'gamma', model: 'sum-model', enabled: false });
  try {
    const r = await post('/v1/chat/completions', { model: 'auto', max_tokens: 4000, messages: [{ role: 'user', content: words(12000) }] });
    assert.equal(r.status, 503, r.text);
    assert.match(r.json.error.message, /All free models failed/);
    assert.match(r.json.error.message, /Not tried: gamma: .*retired by the provider/);
  } finally {
    await post('/admin/api/models/toggle', { provider: 'delta', model: 'ok-model', enabled: true });
    await post('/admin/api/models/toggle', { provider: 'gamma', model: 'sum-model', enabled: true });
  }
});

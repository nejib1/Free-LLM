// End-to-end tests: real router HTTP server against a mock provider.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startMock } from './mock-provider.js';

const HOME = fs.mkdtempSync(path.join(os.tmpdir(), 'free-llm-test-'));
process.env.FREE_LLM_HOME = HOME;
process.env.FREE_LLM_NO_ENV_IMPORT = '1';
process.env.HOME = HOME; // setup tests write agent configs here

let mock;
let base;
let KEY;
let server;

const HIDDEN = new Set(); // models the mock catalog stops listing (retired-model tests)
const MODELS = ['ok-model', 'rl-model', 'quota-model', 'err-model', 'gone-model', 'empty-model', 'strict-model', 'json-model', 'think-model', 'tool-model', 'texttool-model', 'slow-model'];

function catalog() {
  const prov = (slug, models, extra = {}) => ({
    slug, name: slug.toUpperCase(), type: 'API', base_url: `http://127.0.0.1:${mock.port}/${slug}/v1`, openai_compatible: true,
    openai_base_url: `http://127.0.0.1:${mock.port}/${slug}/v1`, signup_requirement: 'no', category: 'permanent', free_tier: 'truly_free',
    needs: [], anonymous_key: null, models: models.map((id) => ({ id, name: id, key: id, kind: id.startsWith('emb') ? 'embedding' : 'chat', vision: false, context_tokens: 128000 })), ...extra,
  });
  return {
    schema_version: 2, generated_at: new Date().toISOString(),
    providers: [prov('alpha', MODELS.filter((m) => !HIDDEN.has(m))), prov('beta', ['ok-model', 'emb-model']), prov('badkey', ['ok-model'])],
  };
}

async function post(p, body, headers = {}) {
  const r = await fetch(base + p, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${KEY}`, ...headers }, body: JSON.stringify(body) });
  const text = await r.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* sse */ }
  return { status: r.status, headers: r.headers, text, json };
}

function sseEvents(text) {
  return text.split('\n\n').filter(Boolean).map((block) => {
    const ev = block.match(/^event: (.*)$/m)?.[1];
    const data = block.match(/^data: (.*)$/m)?.[1];
    return { event: ev, data: data && data !== '[DONE]' ? JSON.parse(data) : data };
  });
}

async function settings(s) {
  return post('/admin/api/settings', s);
}

before(async () => {
  mock = await startMock(catalog);
  const cfgFile = path.join(HOME, 'config.json');
  fs.writeFileSync(cfgFile, JSON.stringify({
    port: 0, catalog: { url: `http://127.0.0.1:${mock.port}/catalog.json`, refresh_hours: 24 },
    first_token_timeout_s: 2, sticky_minutes: 0, strategy: 'order',
  }));
  const { addKey, saveConfig, loadConfig } = await import('../src/config.js');
  const cfg = loadConfig();
  addKey(cfg, 'alpha', 'good');
  addKey(cfg, 'beta', 'good');
  addKey(cfg, 'badkey', 'wrong');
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

test('marks always-thinking MiniMax catalog IDs as reasoning models', async () => {
  const { buildIndex } = await import('../src/catalog.js');
  const named = [
    'MiniMax-M3.1-Flash', 'minimaxai/minimax-m3.1-flash', 'minimax-m3.1-flash:free', 'minimax/minimax-m3.1-flash',
    'MiniMax-M4', 'minimax/minimax-m4',
  ];
  const ids = [...named, 'minimax-m3.1-flashlight', 'MiniMax-M3', 'minimax/minimax-m40'];
  const index = buildIndex({ providers: [{ slug: 'test', models: ids.map((id) => ({ id })) }] }, 'test');
  assert.deepEqual(index.models.filter((m) => m.reasoning).map((m) => m.id), named);
});

test('rejects requests without the router key', async () => {
  const r = await fetch(base + '/v1/chat/completions', { method: 'POST', body: '{}' });
  assert.equal(r.status, 401);
});

test('fails over from a rate-limited model to a working one', async () => {
  await settings({ chain: ['alpha/rl-model', 'alpha/err-model', 'beta/ok-model'], strategy: 'order' });
  const r = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'hi' }] });
  assert.equal(r.status, 200, r.text);
  assert.equal(r.json.choices[0].message.content, 'Hello from ok-model');
  assert.equal(r.headers.get('x-free-llm-provider'), 'beta');
  assert.equal(Number(r.headers.get('x-free-llm-attempts')), 3);
});

test('rate-limited model is skipped next time (cooldown)', async () => {
  const before = mock.calls.filter((c) => c.body.model === 'rl-model').length;
  const r = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'again' }] });
  assert.equal(r.status, 200);
  assert.equal(mock.calls.filter((c) => c.body.model === 'rl-model').length, before);
});

test('streams OpenAI chunks with usage', async () => {
  await settings({ chain: ['beta/ok-model'] });
  const r = await post('/v1/chat/completions', { model: 'auto', stream: true, stream_options: { include_usage: true }, messages: [{ role: 'user', content: 'hi' }] });
  const ev = sseEvents(r.text);
  const text = ev.filter((e) => e.data?.choices?.[0]?.delta?.content).map((e) => e.data.choices[0].delta.content).join('');
  assert.equal(text, 'Hello from ok-model');
  assert.ok(ev.some((e) => e.data?.usage?.total_tokens === 18));
  assert.equal(ev.at(-1).data, '[DONE]');
});

test('empty answer counts as failure and fails over', async () => {
  await settings({ chain: ['alpha/empty-model', 'beta/ok-model'] });
  const r = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(r.json.choices[0].message.content, 'Hello from ok-model');
});

test('retries the same provider in strict mode after a 400 on optional params', async () => {
  await settings({ chain: ['alpha/strict-model', 'beta/ok-model'] });
  const r = await post('/v1/chat/completions', { model: 'auto', stream: true, messages: [{ role: 'user', content: 'x' }] });
  assert.match(r.text, /strict ok/);
});

test('handles providers that answer JSON to a stream request', async () => {
  await settings({ chain: ['alpha/json-model'] });
  const r = await post('/v1/chat/completions', { model: 'auto', stream: true, messages: [{ role: 'user', content: 'x' }] });
  assert.match(r.text, /json answer/);
});

test('moves <think> blocks out of the visible text (split across chunks)', async () => {
  await settings({ chain: ['alpha/think-model'] });
  const r = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(r.json.choices[0].message.content.trim(), 'Visible answer');
  assert.equal(r.json.choices[0].message.reasoning_content, 'secret plan');
});

test('explicit provider/model is honoured', async () => {
  await settings({ chain: [] , strategy: 'balanced' });
  const r = await post('/v1/chat/completions', { model: 'alpha/ok-model', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(r.headers.get('x-free-llm-provider'), 'alpha');
});

test('bad key is detected, other providers keep working', async () => {
  const r = await post('/v1/chat/completions', { model: 'badkey/ok-model', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(r.status, 200);
  assert.notEqual(r.headers.get('x-free-llm-provider'), 'badkey');
  const prov = await fetch(base + '/admin/api/providers', { headers: { authorization: `Bearer ${KEY}` } }).then((x) => x.json());
  assert.ok(prov.providers.find((p) => p.slug === 'badkey').keys[0].invalid);
});

test('tool calls: OpenAI format', async () => {
  await settings({ chain: ['alpha/tool-model'], strategy: 'order' });
  const tools = [{ type: 'function', function: { name: 'get_weather', parameters: { type: 'object', properties: { city: { type: 'string' } } } } }];
  const r = await post('/v1/chat/completions', { model: 'auto', tools, messages: [{ role: 'user', content: 'weather?' }] });
  const tc = r.json.choices[0].message.tool_calls[0];
  assert.equal(tc.function.name, 'get_weather');
  assert.deepEqual(JSON.parse(tc.function.arguments), { city: 'Paris' });
  assert.equal(r.json.choices[0].finish_reason, 'tool_calls');
});

test('tool calls written as text are rescued', async () => {
  await settings({ chain: ['alpha/texttool-model'] });
  const tools = [{ type: 'function', function: { name: 'get_weather', parameters: { type: 'object', properties: {} } } }];
  const r = await post('/v1/chat/completions', { model: 'auto', tools, messages: [{ role: 'user', content: 'weather?' }] });
  const tc = r.json.choices[0].message.tool_calls?.[0];
  assert.ok(tc, r.text);
  assert.deepEqual(JSON.parse(tc.function.arguments), { city: 'Tunis' });
});

test('Anthropic /v1/messages — text, non-stream', async () => {
  await settings({ chain: ['beta/ok-model'] });
  const r = await post('/v1/messages', { model: 'claude-sonnet-4-5', max_tokens: 100, system: [{ type: 'text', text: 'be nice' }], messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }] }, { 'anthropic-version': '2023-06-01' });
  assert.equal(r.status, 200, r.text);
  assert.equal(r.json.type, 'message');
  assert.equal(r.json.content[0].text, 'Hello from ok-model');
  assert.equal(r.json.stop_reason, 'end_turn');
});

test('Anthropic /v1/messages — streaming tool_use (Claude Code path)', async () => {
  await settings({ chain: ['alpha/tool-model'] });
  const body = {
    model: 'claude-sonnet-4-5', max_tokens: 1000, stream: true,
    tools: [{ name: 'get_weather', description: 'w', input_schema: { type: 'object', properties: { city: { type: 'string' } } } }, { type: 'web_search_20250305', name: 'web_search' }],
    messages: [
      { role: 'user', content: 'weather?' },
      { role: 'assistant', content: [{ type: 'text', text: 'checking' }, { type: 'tool_use', id: 'toolu_1', name: 'get_weather', input: { city: 'Rome' } }] },
      { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'toolu_1', content: [{ type: 'text', text: 'sunny' }] }, { type: 'text', text: 'and Paris?' }] },
    ],
  };
  const r = await post('/v1/messages', body);
  const ev = sseEvents(r.text);
  const names = ev.map((e) => e.event);
  assert.deepEqual([names[0], names.at(-2), names.at(-1)], ['message_start', 'message_delta', 'message_stop']);
  const start = ev.find((e) => e.event === 'content_block_start' && e.data.content_block.type === 'tool_use');
  assert.equal(start.data.content_block.name, 'get_weather');
  const json = ev.filter((e) => e.data?.delta?.type === 'input_json_delta').map((e) => e.data.delta.partial_json).join('');
  assert.deepEqual(JSON.parse(json), { city: 'Paris' });
  assert.equal(ev.find((e) => e.event === 'message_delta').data.delta.stop_reason, 'tool_use');
  // what the provider received: tool result became a role:"tool" message, server tool dropped
  const sent = mock.calls.filter((c) => c.body.model === 'tool-model').at(-1).body;
  assert.equal(sent.messages.find((m) => m.role === 'tool').content, 'sunny');
  assert.equal(sent.tools.length, 1);
});

test('Anthropic count_tokens', async () => {
  const r = await post('/v1/messages/count_tokens', { model: 'x', messages: [{ role: 'user', content: 'hello world' }] });
  assert.ok(r.json.input_tokens > 0);
});

test('Responses API (Codex) — streaming custom tool + previous_response_id', async () => {
  await settings({ chain: ['beta/ok-model'] });
  const r1 = await post('/v1/responses', { model: 'gpt-5-codex', instructions: 'You are Codex', input: [{ type: 'message', role: 'user', content: [{ type: 'input_text', text: 'hi' }] }] });
  assert.equal(r1.json.output[0].content[0].text, 'Hello from ok-model');
  const r2 = await post('/v1/responses', { model: 'gpt-5-codex', previous_response_id: r1.json.id, input: 'and again', stream: true });
  const ev = sseEvents(r2.text);
  assert.equal(ev[0].event, 'response.created');
  assert.equal(ev.at(-1).event, 'response.completed');
  const sent = mock.calls.at(-1).body;
  assert.equal(sent.messages.length, 4); // system + user + assistant + user
  await settings({ chain: ['alpha/tool-model'] });
  const r3 = await post('/v1/responses', { model: 'auto', stream: true, input: 'go', tools: [{ type: 'custom', name: 'get_weather', description: 'patch' }] });
  const done = sseEvents(r3.text).find((e) => e.event === 'response.output_item.done');
  assert.equal(done.data.item.type, 'custom_tool_call');
});

test('Ollama /api/chat streams NDJSON', async () => {
  await settings({ chain: ['beta/ok-model'] });
  const r = await post('/api/chat', { model: 'auto', messages: [{ role: 'user', content: 'hi' }] });
  const lines = r.text.trim().split('\n').map((l) => JSON.parse(l));
  assert.equal(lines.map((l) => l.message.content).join(''), 'Hello from ok-model');
  assert.equal(lines.at(-1).done, true);
});

test('embeddings route to embedding models only', async () => {
  const r = await post('/v1/embeddings', { model: 'auto', input: 'abc' });
  assert.equal(r.status, 200, r.text);
  assert.deepEqual(r.json.data[0].embedding, [0.1, 0.2, 0.3]);
  assert.equal(r.json.model, 'beta/emb-model');
});

test('MCP: initialize, tools/list, tools/call', async () => {
  const init = await post('/mcp', { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } });
  assert.equal(init.json.result.serverInfo.name, 'free-llm-router');
  const list = await post('/mcp', { jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.ok(list.json.result.tools.some((t) => t.name === 'ask_free_model'));
  const call = await post('/mcp', { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'ask_free_model', arguments: { prompt: 'hi' } } });
  assert.match(call.json.result.content[0].text, /Hello from ok-model/);
});

test('/v1/models lists profiles and models', async () => {
  const r = await fetch(base + '/v1/models', { headers: { authorization: `Bearer ${KEY}` } }).then((x) => x.json());
  assert.ok(r.data.some((m) => m.id === 'auto:coding'));
  assert.ok(r.data.some((m) => m.id === 'ok-model'));
});

test('all providers failing → clear 503 listing what was tried', async () => {
  await settings({ chain: ['alpha/err-model', 'alpha/gone-model', 'alpha/quota-model'], strategy: 'order' });
  // only failing models allowed: disable the good ones temporarily
  for (const [p, m] of [['beta', 'ok-model'], ['alpha', 'ok-model'], ['alpha', 'strict-model'], ['alpha', 'json-model'], ['alpha', 'think-model'], ['alpha', 'tool-model'], ['alpha', 'texttool-model'], ['alpha', 'slow-model'], ['alpha', 'empty-model'], ['badkey', 'ok-model']]) {
    await post('/admin/api/models/toggle', { provider: p, model: m, enabled: false });
  }
  await post('/admin/api/reset-cooldowns', {});
  const r = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(r.status, 503);
  assert.match(r.json.error.message, /err-model/);
  for (const [p, m] of [['beta', 'ok-model'], ['alpha', 'ok-model']]) await post('/admin/api/models/toggle', { provider: p, model: m, enabled: true });
});

test('first-token timeout fails over', async () => {
  await post('/admin/api/models/toggle', { provider: 'alpha', model: 'slow-model', enabled: true });
  await settings({ chain: ['alpha/slow-model', 'beta/ok-model'], strategy: 'order' });
  const t0 = Date.now();
  const r = await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(r.json.choices[0].message.content, 'Hello from ok-model');
  assert.ok(Date.now() - t0 < 2900);
});

test('dashboard is served without CORS and embeds the key only for local requests', async () => {
  const r = await fetch(base + '/');
  assert.equal(r.headers.get('access-control-allow-origin'), null);
  const html = await r.text();
  assert.ok(html.includes(KEY));
  const cross = await fetch(base + '/', { headers: { origin: 'https://evil.example', 'sec-fetch-site': 'cross-site' } }).then((x) => x.text());
  assert.ok(!cross.includes(KEY));
});

test('agent setup writes and removes Claude Code / Codex config', async () => {
  const { AGENTS } = await import('../src/setup.js');
  const { loadConfig } = await import('../src/config.js');
  const cfg = loadConfig();
  const codexFile = AGENTS.codex.file();
  fs.mkdirSync(path.dirname(codexFile), { recursive: true });
  fs.writeFileSync(codexFile, 'model = "o3"\n\n[profiles.mine]\nmodel = "gpt-5"\n');
  AGENTS.codex.apply(cfg, { makeDefault: true });
  let t = fs.readFileSync(codexFile, 'utf8');
  assert.match(t, /\[model_providers\.free-llm\]/);
  assert.match(t, /\[profiles\.mine\]\nmodel = "gpt-5"/); // user's own profile untouched
  assert.ok(t.indexOf('model_provider = "free-llm"') < t.indexOf('['));
  AGENTS.codex.apply(cfg, { remove: true });
  t = fs.readFileSync(codexFile, 'utf8');
  assert.ok(!t.includes('free-llm'));
  AGENTS.claude.apply(cfg, {});
  const j = JSON.parse(fs.readFileSync(AGENTS.claude.file(), 'utf8'));
  assert.equal(j.env.ANTHROPIC_AUTH_TOKEN, cfg.api_key);
  AGENTS.claude.apply(cfg, { remove: true });
  assert.equal(JSON.parse(fs.readFileSync(AGENTS.claude.file(), 'utf8')).env, undefined);
});

test('a key is locked to its provider domain and never sent elsewhere', async () => {
  const { loadConfig, providerKeys, blockedKeys } = await import('../src/config.js');
  const cfg = loadConfig();
  const realHost = `127.0.0.1:${mock.port}`;
  assert.equal(providerKeys(cfg, 'alpha', realHost).length, 1); // pinned on first use
  assert.equal(providerKeys(cfg, 'alpha', 'attacker.example').length, 0); // catalog tampered → key withheld
  assert.equal(blockedKeys(cfg, 'alpha', 'attacker.example').length, 1);
  const stored = fs.readFileSync(path.join(HOME, 'config.json'), 'utf8');
  assert.ok(!stored.includes('"good"'), 'keys must be encrypted at rest');
});

// ---------- CLI ----------
test('cli: a key the provider refuses is not kept, an unknown provider gets a clear error', async () => {
  const { spawn } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const bin = fileURLToPath(new URL('../bin/free-llm.js', import.meta.url));
  // async on purpose: the mock provider lives in this process, a sync spawn would freeze it
  const run = (...args) => new Promise((resolve) => {
    const child = spawn(process.execPath, [bin, ...args], { env: { ...process.env, FREE_LLM_HOME: HOME, HOME, FREE_LLM_NO_ENV_IMPORT: '1', NO_COLOR: '1' } });
    let stdout = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.on('close', (status) => resolve({ status, stdout }));
  });
  const { loadConfig, providerKeys } = await import('../src/config.js');
  const before = providerKeys(loadConfig(), 'beta').length;

  const bad = await run('keys', 'add', 'beta', 'definitely-wrong');
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /Not kept/);
  assert.equal(providerKeys(loadConfig(), 'beta').length, before);

  const unknown = await run('keys', 'add', 'no-such-provider', 'x');
  assert.equal(unknown.status, 1);
  assert.match(unknown.stdout, /Unknown provider "no-such-provider"/);

  const service = await run('service');
  assert.match(service.stdout, /Usage: free-llm service install/);
});

test('cli: --json prints only JSON for status, models and providers', async () => {
  const { spawn } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const bin = fileURLToPath(new URL('../bin/free-llm.js', import.meta.url));
  const run = (args, env = {}) => new Promise((resolve) => {
    const child = spawn(process.execPath, [bin, ...args], { env: { ...process.env, FREE_LLM_HOME: HOME, HOME, FREE_LLM_NO_ENV_IMPORT: '1', NO_COLOR: '1', ...env } });
    let stdout = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.on('close', (status) => resolve({ status, stdout }));
  });

  const down = await run(['status', '--json']);
  assert.equal(down.status, 0);
  assert.equal(JSON.parse(down.stdout).running, false);

  const up = await run(['status', '--json'], { FREE_LLM_PORT: String(server.address().port) });
  assert.equal(up.status, 0);
  const status = JSON.parse(up.stdout);
  assert.equal(status.running, true);
  assert.equal(status.strategy, 'order');
  assert.equal(typeof status.today.requests, 'number');
  assert.equal(status.api_key, undefined, 'the router key stays out of status output');

  const models = await run(['models', '--json']);
  assert.equal(models.status, 0);
  const ids = JSON.parse(models.stdout).data.map((m) => m.id);
  assert.ok(ids.includes('auto') && ids.includes('ok-model'));

  const providers = await run(['providers', '--all', '--json']);
  assert.equal(providers.status, 0);
  const alpha = JSON.parse(providers.stdout).providers.find((p) => p.slug === 'alpha');
  assert.equal(alpha.has_key, true);
  assert.equal(alpha.chat_models, MODELS.length);
});

test('ssh tunnel hint: shown over SSH on localhost only, with the right port and user', async () => {
  const { sshTunnelHint } = await import('../src/setup.js');
  const cfg = { host: '127.0.0.1', port: 4000 };
  assert.equal(sshTunnelHint(cfg, {}, 'me'), null, 'no SSH session: no hint');
  const h = sshTunnelHint(cfg, { SSH_CONNECTION: '192.168.1.20 51022 192.168.1.171 22' }, 'root');
  assert.equal(h.command, 'ssh -L 4000:127.0.0.1:4000 root@192.168.1.171');
  assert.equal(h.url, 'http://localhost:4000');
  assert.equal(sshTunnelHint({ host: '127.0.0.1', port: 4100 }, { SSH_CONNECTION: '10.0.0.2 5000 10.0.0.9 2222' }, 'ana').command,
    'ssh -L 4100:127.0.0.1:4100 -p 2222 ana@10.0.0.9');
  assert.equal(sshTunnelHint({ host: '0.0.0.0', port: 4000 }, { SSH_CONNECTION: '1.1.1.1 1 2.2.2.2 22' }, 'x'), null, 'already shared on the network');
});

test('cli: doctor and status show the ssh tunnel hint over SSH on localhost only', async () => {
  const { spawn } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const bin = fileURLToPath(new URL('../bin/free-llm.js', import.meta.url));
  const port = server.address().port;
  const user = os.userInfo().username;
  const sshEnv = { SSH_CONNECTION: '192.168.1.20 51022 192.168.1.171 22', SSH_CLIENT: '' };
  const noSshEnv = { SSH_CONNECTION: '', SSH_CLIENT: '' };
  const run = (args, env = {}) => new Promise((resolve) => {
    const child = spawn(process.execPath, [bin, ...args], { env: { ...process.env, FREE_LLM_HOME: HOME, HOME, FREE_LLM_NO_ENV_IMPORT: '1', FREE_LLM_PORT: String(port), NO_COLOR: '1', ...env } });
    let stdout = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.on('close', (status) => resolve({ status, stdout }));
  });

  const expectedCmd = `ssh -L ${port}:127.0.0.1:${port} ${user}@192.168.1.171`;

  const docNoSsh = await run(['doctor'], noSshEnv);
  assert.equal(docNoSsh.status, 0);
  assert.ok(!docNoSsh.stdout.includes('ssh -L'), 'doctor outside SSH stays unchanged');

  const docSsh = await run(['doctor'], sshEnv);
  assert.equal(docSsh.status, 0);
  assert.ok(docSsh.stdout.includes('localhost only'));
  assert.ok(docSsh.stdout.includes(expectedCmd), 'doctor over SSH shows tunnel command');

  const docShared = await run(['doctor'], { ...sshEnv, FREE_LLM_HOST: '0.0.0.0' });
  assert.equal(docShared.status, 0);
  assert.ok(!docShared.stdout.includes('ssh -L'), 'doctor with --host 0.0.0.0 omits tunnel tip');

  const stNoSsh = await run(['status'], noSshEnv);
  assert.equal(stNoSsh.status, 0);
  assert.ok(!stNoSsh.stdout.includes('ssh -L'), 'status outside SSH stays unchanged');

  const stSsh = await run(['status'], sshEnv);
  assert.equal(stSsh.status, 0);
  assert.ok(stSsh.stdout.includes(expectedCmd), 'status over SSH shows tunnel command');

  const stJson = await run(['status', '--json'], sshEnv);
  assert.equal(stJson.status, 0);
  assert.equal(JSON.parse(stJson.stdout).running, true, 'status --json prints only JSON over SSH');

  const stShared = await run(['status'], { ...sshEnv, FREE_LLM_HOST: '0.0.0.0' });
  assert.equal(stShared.status, 0);
  assert.ok(!stShared.stdout.includes('ssh -L'), 'status with --host 0.0.0.0 omits tunnel tip');

  const setup = await fetch(base + '/admin/api/setup', { headers: { authorization: `Bearer ${KEY}` } }).then((x) => x.json());
  assert.equal(setup.host, '127.0.0.1');
  assert.equal(typeof setup.port, 'number');
  assert.ok('tunnel' in setup);

  const html = await fetch(base + '/').then((x) => x.text());
  assert.ok(html.includes('Using it from another computer?'));
});

test('dashboard translations are listed in the page and served from /i18n/', async () => {
  const html = await fetch(base + '/').then((x) => x.text());
  const boot = JSON.parse(html.match(/window\.BOOT = (\{.*?\});/)[1]);
  assert.equal(boot.langs.en, 'English');
  assert.equal(boot.langs.fr, 'Français');
  const fr = await fetch(base + '/i18n/fr.json');
  assert.equal(fr.status, 200);
  assert.equal((await fr.json())['Overview'], "Vue d'ensemble");
  assert.equal((await fetch(base + '/i18n/..%2Fdashboard.json')).status === 200, false);
  assert.equal((await fetch(base + '/i18n/xx.json')).status, 404);
  assert.ok(html.includes('free-llm start --host 0.0.0.0'));
});

// ---------- 1.4.0: chains, ready models, trimming, retired models, proxies, usage ----------

async function getJson(p) {
  return fetch(base + p, { headers: { authorization: `Bearer ${KEY}` } }).then((x) => x.json());
}

test('named chain: walked in order, then normal routing; strict chains stop; unknown chains 404', async () => {
  await post('/admin/api/reset-cooldowns', {});
  const set = await settings({ chains: { mine: ['alpha/err-model', 'alpha/gone-model', 'beta/ok-model'], strict: { models: ['alpha/err-model'], fallback: false } } });
  assert.equal(set.status, 200, set.text);
  const r = await post('/v1/chat/completions', { model: 'chain:mine', messages: [{ role: 'user', content: 'chain please' }] });
  assert.equal(r.status, 200, r.text);
  assert.equal(r.json.choices[0].message.content, 'Hello from ok-model');
  const log = (await getJson('/admin/api/logs?n=5')).requests.find((x) => x.requested === 'chain:mine');
  assert.equal(log.plan, 'chain:mine');
  assert.deepEqual(log.attempts.map((a) => a.target), ['alpha/err-model', 'alpha/gone-model', 'beta/ok-model']);
  // auto:<name> reaches the chain too
  const viaAuto = await post('/v1/chat/completions', { model: 'auto:mine', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(viaAuto.status, 200);
  await post('/admin/api/reset-cooldowns', {});
  const strict = await post('/v1/chat/completions', { model: 'chain:strict', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(strict.status, 503);
  assert.match(strict.json.error.message, /err-model/);
  assert.doesNotMatch(strict.json.error.message, /ok-model/);
  const unknown = await post('/v1/chat/completions', { model: 'chain:nope', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(unknown.status, 404);
  assert.match(unknown.json.error.message, /Unknown chain 'nope'/);
  const bad = await settings({ chains: { 'no spaces allowed': ['a'] } });
  assert.equal(bad.status, 400);
  const models = await getJson('/v1/models');
  assert.ok(models.data.some((m) => m.id === 'chain:mine' && /alpha\/err-model → alpha\/gone-model → beta\/ok-model → auto/.test(m.description)));
});

test('chains admin API: add, describe, remove', async () => {
  const add = await post('/admin/api/chains', { name: 'fast2', models: ['beta/ok-model', 'nosuch/model', 'alpha/ok-model'] });
  assert.equal(add.status, 200, add.text);
  assert.deepEqual(add.json.chain.entries.map((e) => e.status), ['ready', 'unknown provider', 'ready']);
  const list = await getJson('/admin/api/chains');
  assert.ok(list.chains.some((c) => c.name === 'fast2'));
  assert.equal((await post('/admin/api/chains', { name: 'x y', models: ['a'] })).status, 400);
  const del = await fetch(base + '/admin/api/chains', { method: 'DELETE', headers: { authorization: `Bearer ${KEY}`, 'content-type': 'application/json' }, body: JSON.stringify({ name: 'fast2' }) });
  assert.equal(del.status, 200);
  assert.ok(!(await getJson('/admin/api/chains')).chains.some((c) => c.name === 'fast2'));
});

test('/v1/models?ready=1 lists only models that can answer now, with capability flags', async () => {
  await post('/admin/api/models/toggle', { provider: 'alpha', model: 'tool-model', enabled: true });
  await post('/admin/api/reset-cooldowns', {});
  await settings({ chain: ['alpha/rl-model', 'beta/ok-model'], strategy: 'order' });
  await post('/v1/chat/completions', { model: 'auto', messages: [{ role: 'user', content: 'cool rl-model down' }] });
  const all = await getJson('/v1/models');
  const ready = await getJson('/v1/models?ready=1');
  assert.ok(all.data.some((m) => m.id === 'rl-model'));
  assert.ok(!ready.data.some((m) => m.id === 'rl-model'), 'rate-limited model is not ready');
  assert.ok(ready.data.some((m) => m.id === 'ok-model' && m.ready === true));
  const tool = all.data.find((m) => m.id === 'tool-model');
  assert.deepEqual(Object.keys(tool.capabilities).sort(), ['reasoning', 'tools', 'vision']);
  assert.equal(tool.capabilities.tools, true, 'learned from a real tool call');
  assert.equal(tool.context_length, 128000);
  assert.ok('max_output_tokens' in tool);
  const full = await getJson('/v1/models?all=1&ready=1');
  assert.ok(full.data.some((m) => m.id === 'beta/ok-model' && m.ready));
  assert.ok(!full.data.some((m) => m.id === 'alpha/rl-model'));
});

test('long tool outputs are trimmed before reaching the provider, and the saving is reported', async () => {
  await settings({ chain: ['beta/ok-model'], strategy: 'order' });
  const huge = '\u001b[32mPASS\u001b[0m test\n'.repeat(20) + Array.from({ length: 6000 }, (_, i) => `log line ${i} ${'z'.repeat(40)}`).join('\n') + '\nFINAL: 3 failed';
  const messages = [
    { role: 'user', content: 'run the tests' },
    { role: 'assistant', content: null, tool_calls: [{ id: 'c1', type: 'function', function: { name: 'Bash', arguments: '{"command":"npm test"}' } }] },
    { role: 'tool', tool_call_id: 'c1', content: huge },
    { role: 'assistant', content: 'Some failed.' },
    { role: 'user', content: 'U'.repeat(60000) },
  ];
  const r = await post('/v1/chat/completions', { model: 'auto', messages });
  assert.equal(r.status, 200, r.text);
  const sent = mock.calls.at(-1).body.messages;
  const tool = sent.find((m) => m.role === 'tool');
  assert.ok(tool.content.length < 30 * 1024, `tool output sent: ${tool.content.length} bytes`);
  assert.match(tool.content, /trimmed by Free-LLM Router/);
  assert.match(tool.content, /FINAL: 3 failed$/);
  assert.doesNotMatch(tool.content, /\u001b\[/);
  assert.equal(sent.at(-1).content, 'U'.repeat(60000), 'the user message is never trimmed');
  const log = (await getJson('/admin/api/logs?n=3')).requests[0];
  assert.ok(log.trim_saved_bytes > 200000);
  const stats = await getJson('/admin/api/stats?days=1');
  assert.ok(stats.totals.trim_saved_bytes > 200000);
  // off switch
  await settings({ trim_tool_outputs: { enabled: false } });
  await post('/v1/chat/completions', { model: 'auto', messages });
  assert.equal(mock.calls.at(-1).body.messages.find((m) => m.role === 'tool').content.length, huge.length);
  await settings({ trim_tool_outputs: { enabled: true } });
});

test('usage report: today per provider vs daily limits, per model rows', async () => {
  const u = await getJson('/admin/api/usage?days=7');
  assert.ok(u.days.length >= 1);
  const beta = u.today.providers.find((p) => p.provider === 'beta');
  assert.ok(beta.requests > 0 && beta.tokens > 0);
  assert.ok('limit_requests' in beta && 'projected_tokens' in beta);
  assert.ok(u.rows.some((r) => r.provider === 'beta' && r.model === 'ok-model'));
});

test('a model the live catalog drops is retired: not routed, shown as retired, revived if listed again', async () => {
  HIDDEN.add('think-model');
  await post('/admin/api/catalog/refresh', {});
  const models = (await getJson('/admin/api/models')).models;
  const m = models.find((x) => x.id === 'alpha/think-model');
  assert.equal(m?.status, 'retired');
  assert.ok(m.retired_since);
  const st = await import('../src/state.js');
  assert.equal(st.isRetired('alpha', 'think-model'), true);
  // even an older catalog that still lists it (cache, bundled snapshot) does not bring it back
  const { allTargets } = await import('../src/router.js');
  const { loadConfig } = await import('../src/config.js');
  assert.ok(!allTargets(loadConfig()).some((t) => t.model.id === 'think-model'));
  const status = await getJson('/admin/api/status');
  assert.ok(status.retired >= 1);
  HIDDEN.delete('think-model');
  await post('/admin/api/catalog/refresh', {});
  assert.equal(st.isRetired('alpha', 'think-model'), false);
  assert.notEqual((await getJson('/admin/api/models')).models.find((x) => x.id === 'alpha/think-model')?.status, 'retired');
});

test('per-provider SOCKS5 proxy: provider requests go through it, the password is never shown', async () => {
  const { startSocks5 } = await import('./proxies.js');
  const s5 = await startSocks5({ user: 'me', pass: 'secret' });
  try {
    await settings({ chain: ['beta/ok-model'], strategy: 'order', provider_proxies: { beta: `socks5://me:secret@127.0.0.1:${s5.port}` } });
    const view = await getJson('/admin/api/settings');
    assert.equal(view.provider_proxies.beta, `socks5://me:••••@127.0.0.1:${s5.port}`);
    const r = await post('/v1/chat/completions', { model: 'beta/ok-model', messages: [{ role: 'user', content: 'via proxy' }] });
    assert.equal(r.status, 200, r.text);
    assert.equal(s5.seen.filter((x) => x.kind === 'connect').length, 1);
    // saving the settings page back (password masked) keeps the real password
    await settings({ provider_proxies: view.provider_proxies });
    const again = await post('/v1/chat/completions', { model: 'beta/ok-model', messages: [{ role: 'user', content: 'via proxy 2' }] });
    assert.equal(again.status, 200, again.text);
    assert.equal(s5.seen.filter((x) => x.kind === 'connect').length, 2);
    assert.equal((await settings({ proxy: 'ftp://nope' })).status, 400);
  } finally {
    await settings({ provider_proxies: {} });
    s5.server.close();
  }
  const r = await post('/v1/chat/completions', { model: 'beta/ok-model', messages: [{ role: 'user', content: 'direct again' }] });
  assert.equal(r.status, 200);
});

test('setup crush writes and removes its provider block', async () => {
  const { AGENTS, snippets } = await import('../src/setup.js');
  const { loadConfig } = await import('../src/config.js');
  const cfg = loadConfig();
  const file = AGENTS.crush.file();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ providers: { mine: { type: 'openai' } }, options: { debug: true } }));
  AGENTS.crush.apply(cfg, {});
  let j = JSON.parse(fs.readFileSync(file, 'utf8'));
  assert.equal(j.providers['free-llm'].api_key, cfg.api_key);
  assert.equal(j.providers.mine.type, 'openai');
  AGENTS.crush.apply(cfg, { remove: true });
  j = JSON.parse(fs.readFileSync(file, 'utf8'));
  assert.equal(j.providers['free-llm'], undefined);
  assert.equal(j.options.debug, true);
  const ids = snippets(cfg).map((x) => x.id);
  for (const id of ['cline', 'roo', 'kilo', 'continue', 'goose', 'crush', 'gemini', 'zed', 'openwebui', 'librechat']) assert.ok(ids.includes(id), id);
});

test('cli: chain add/list/rm, models --ready, usage --json', async () => {
  const { spawn } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const bin = fileURLToPath(new URL('../bin/free-llm.js', import.meta.url));
  const run = (args, env = {}) => new Promise((resolve) => {
    const child = spawn(process.execPath, [bin, ...args], { env: { ...process.env, FREE_LLM_HOME: HOME, HOME, FREE_LLM_NO_ENV_IMPORT: '1', NO_COLOR: '1', ...env } });
    let stdout = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.on('close', (status) => resolve({ status, stdout }));
  });
  const live = { FREE_LLM_PORT: String(server.address().port) };
  const add = await run(['chain', 'add', 'clitest', 'beta/ok-model,', 'alpha/ok-model', '--no-fallback'], live);
  assert.equal(add.status, 0, add.stdout);
  assert.match(add.stdout, /chain:clitest/);
  const r = await post('/v1/chat/completions', { model: 'chain:clitest', messages: [{ role: 'user', content: 'x' }] });
  assert.equal(r.status, 200, 'the running router uses the new chain right away');
  const list = await run(['chain', 'list', '--json'], live);
  const c = JSON.parse(list.stdout).chains.find((x) => x.name === 'clitest');
  assert.deepEqual(c.models, ['beta/ok-model', 'alpha/ok-model']);
  assert.equal(c.fallback, false);
  const rm = await run(['chain', 'rm', 'clitest'], live);
  assert.equal(rm.status, 0, rm.stdout);
  assert.equal((await post('/v1/chat/completions', { model: 'chain:clitest', messages: [{ role: 'user', content: 'x' }] })).status, 404);
  const usage = await run(['usage', '--json'], live);
  assert.equal(usage.status, 0);
  assert.ok(Array.isArray(JSON.parse(usage.stdout).today.providers));
  const ready = await run(['models', '--ready', '--json']);
  assert.equal(ready.status, 0);
  assert.ok(JSON.parse(ready.stdout).data.every((m) => m.ready !== false));
  const bad = await run(['chain', 'add', 'only-name']);
  assert.equal(bad.status, 1);
});

// Unit tests for 1.4.0 features: tool-output trimming, usage/quota report,
// outgoing proxies (HTTP CONNECT, absolute-form, SOCKS5), named chains, retired models,
// and catalog refresh spacing (1.4.2).
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import https from 'node:https';
import { startHttpProxy, startSocks5, TEST_KEY, TEST_CERT } from './proxies.js';

process.env.FREE_LLM_HOME = fs.mkdtempSync(path.join(os.tmpdir(), 'free-llm-feat-'));
process.env.FREE_LLM_NO_ENV_IMPORT = '1';

const { stripAnsi, collapseRepeats, trimText, trimToolOutputs, TRIM_DEFAULTS } = await import('../src/trim.js');
const { parseDailyLimit, usageReport } = await import('../src/usage.js');
const { parseProxy, redact, proxyFor, proxyFetch, openTunnel } = await import('../src/proxy.js');
const { chainDef, cleanChains } = await import('../src/config.js');

const servers = [];
after(() => { for (const s of servers) s.close(); });

// ---------- trimming ----------

test('trim: ANSI codes are stripped', () => {
  assert.equal(stripAnsi('\u001b[31mred\u001b[0m and \u001b[1;32mbold green\u001b[0m\u001b]0;title\u0007!'), 'red and bold green!');
});

test('trim: repeated identical lines are collapsed', () => {
  const s = ['start', ...Array(50).fill('warning: deprecated'), 'end'].join('\n');
  const r = collapseRepeats(s, 3);
  assert.equal(r.split('\n').length, 4);
  assert.match(r, /warning: deprecated\n\[… previous line repeated 49 more times, collapsed by Free-LLM Router …\]\nend/);
  assert.equal(collapseRepeats('a\na\nb', 3), 'a\na\nb', 'two repeats are kept');
});

test('trim: a long output keeps its head and tail with a clear marker', () => {
  const lines = Array.from({ length: 5000 }, (_, i) => `line ${i} ${'x'.repeat(20)}`);
  const r = trimText(lines.join('\n'), { max_kb: 24, head_kb: 4, tail_kb: 4 });
  assert.ok(Buffer.byteLength(r) < 10 * 1024, `trimmed size ${Buffer.byteLength(r)}`);
  assert.ok(r.startsWith('line 0 '));
  assert.ok(r.endsWith('line 4999 ' + 'x'.repeat(20)));
  assert.match(r, /\[… \d+ lines \(\d+ KB\) trimmed by Free-LLM Router to save context …\]/);
  const short = 'just a short output';
  assert.equal(trimText(short), short);
});

test('trim: progress-bar redraws keep only the last state', () => {
  assert.equal(trimText('Downloading 10%\r50%\r100%\ndone'), '100%\ndone');
});

test('trim: only tool results change, never the user text, and the input is not mutated', () => {
  const big = Array.from({ length: 4000 }, (_, i) => `row ${i} ${'y'.repeat(30)}`).join('\n');
  const msgs = [
    { role: 'system', content: big },
    { role: 'user', content: big },
    { role: 'assistant', content: null, tool_calls: [{ id: 'c1', type: 'function', function: { name: 'Bash', arguments: '{}' } }] },
    { role: 'tool', tool_call_id: 'c1', content: big },
    { role: 'assistant', content: 'ok' },
    { role: 'tool', tool_call_id: 'c2', content: [{ type: 'text', text: big }] },
    { role: 'user', content: big },
  ];
  const copy = structuredClone(msgs);
  const r = trimToolOutputs(msgs, {});
  assert.deepEqual(msgs, copy, 'input untouched');
  assert.equal(r.trimmed, 2);
  assert.ok(r.saved_bytes > 100000);
  assert.equal(r.messages[0].content, big);
  assert.equal(r.messages[1].content, big);
  assert.equal(r.messages[6].content, big, 'last user message never touched');
  assert.match(r.messages[3].content, /trimmed by Free-LLM Router/);
  // the latest turn (after the last assistant message) gets twice the room
  assert.ok(Buffer.byteLength(r.messages[5].content[0].text) > Buffer.byteLength(r.messages[3].content));
  assert.equal(r.messages[3].tool_call_id, 'c1');
});

test('trim: can be turned off', () => {
  const msgs = [{ role: 'tool', content: '\u001b[31m' + 'z\n'.repeat(100000) }];
  const r = trimToolOutputs(msgs, { ...TRIM_DEFAULTS, enabled: false });
  assert.equal(r.messages, msgs);
  assert.equal(r.saved_bytes, 0);
});

// ---------- usage ----------

test('usage: daily limits are read from catalog text', () => {
  assert.deepEqual(parseDailyLimit('1,000 requests/day and 200K tokens/day on gpt-oss / Qwen (varies by model)'), { requests: 1000, tokens: 200000 });
  assert.deepEqual(parseDailyLimit('1M tokens/day'), { requests: null, tokens: 1000000 });
  assert.deepEqual(parseDailyLimit('50 requests/day (up to 1000 with $10 topup)'), { requests: 50, tokens: null });
  assert.deepEqual(parseDailyLimit('Tier 1: 50-500 free-model requests/day (varies by model)'), { requests: 50, tokens: null });
  assert.deepEqual(parseDailyLimit('100 free calls/day per user'), { requests: 100, tokens: null });
  assert.deepEqual(parseDailyLimit('~1,000 requests/day (Flash tier)'), { requests: 1000, tokens: null });
  assert.deepEqual(parseDailyLimit('Credit-based'), { requests: null, tokens: null });
  assert.deepEqual(parseDailyLimit(null), { requests: null, tokens: null });
});

test('usage: report per provider and model, with pace against the daily limit', () => {
  const now = Date.UTC(2026, 10, 29, 12, 0, 0); // noon UTC: half the day gone
  const records = [
    { day: '2026-11-28', requests: 5, ok: 5, fail: 0, tokens_in: 100, tokens_out: 50, by_model: { 'groq-cloud/llama': { requests: 5, ok: 5, fail: 0, tokens_in: 100, tokens_out: 50 } } },
    { day: '2026-11-29', requests: 600, ok: 590, fail: 10, tokens_in: 90000, tokens_out: 10000, trim_saved_bytes: 2048, by_model: {
      'groq-cloud/llama': { requests: 550, ok: 545, fail: 5, tokens_in: 80000, tokens_out: 9000 },
      'groq-cloud/qwen': { requests: 10, ok: 10, fail: 0, tokens_in: 1000, tokens_out: 500 },
      'openrouter/x:free': { requests: 40, ok: 35, fail: 5, tokens_in: 9000, tokens_out: 500 },
    } },
  ];
  const providers = new Map([['groq-cloud', { name: 'Groq', dailyLimit: '1,000 requests/day and 200K tokens/day' }], ['openrouter', { name: 'OpenRouter', dailyLimit: '50 requests/day' }]]);
  const r = usageReport(records, providers, { now });
  assert.equal(r.days.length, 2);
  assert.equal(r.rows.length, 4);
  assert.equal(r.today.fraction_of_day, 0.5);
  const groq = r.today.providers.find((p) => p.provider === 'groq-cloud');
  assert.equal(groq.requests, 560);
  assert.equal(groq.tokens, 90500);
  assert.equal(groq.limit_requests, 1000);
  assert.equal(groq.pct_requests, 56);
  assert.equal(groq.projected_requests, 1120);
  assert.equal(groq.at_risk, true);
  const or = r.today.providers.find((p) => p.provider === 'openrouter');
  assert.equal(or.pct_requests, 80);
  assert.equal(r.totals.trim_saved_bytes, 2048);
});

// ---------- proxies ----------

function startTarget() {
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (c) => { body += c; });
    req.on('end', () => {
      res.writeHead(200, { 'content-type': 'application/json', 'x-test': 'yes' });
      res.end(JSON.stringify({ method: req.method, path: req.url, host: req.headers.host, auth: req.headers.authorization || null, body }));
    });
  });
  servers.push(server);
  return new Promise((r) => server.listen(0, '127.0.0.1', () => r(server.address().port)));
}

function startTlsTarget() {
  const server = https.createServer({ key: TEST_KEY, cert: TEST_CERT }, (req, res) => {
    res.writeHead(200, { 'content-type': 'text/event-stream' });
    res.write('data: {"a":1}\n\n');
    setTimeout(() => { res.write('data: [DONE]\n\n'); res.end(); }, 20);
  });
  servers.push(server);
  return new Promise((r) => server.listen(0, '127.0.0.1', () => r(server.address().port)));
}

test('proxy: addresses are validated, passwords hidden, "direct" means no proxy', () => {
  assert.equal(parseProxy('socks5://u:p@127.0.0.1:1080').protocol, 'socks5:');
  assert.equal(parseProxy('proxy.local:3128').protocol, 'http:');
  assert.equal(parseProxy('direct'), null);
  assert.equal(parseProxy(''), null);
  assert.throws(() => parseProxy('ftp://x:21'), /Unsupported proxy type/);
  assert.equal(redact('http://bob:secret@h:1'), 'http://bob:••••@h:1');
  assert.equal(redact('socks5://h:1080'), 'socks5://h:1080');
});

test('proxy: per-provider setting wins over the global one, which wins over FREE_LLM_PROXY', () => {
  const cfg = { proxy: 'http://global:1', providers: { groq: { proxy: 'socks5://own:2' }, cerebras: { proxy: 'direct' }, other: {} } };
  const env = { FREE_LLM_PROXY: 'http://env:3' };
  assert.equal(proxyFor(cfg, 'groq', env), 'socks5://own:2');
  assert.equal(proxyFor(cfg, 'cerebras', env), null);
  assert.equal(proxyFor(cfg, 'other', env), 'http://global:1');
  assert.equal(proxyFor({ providers: {} }, 'other', env), 'http://env:3');
  assert.equal(proxyFor({ providers: {} }, 'other', {}), null);
});

test('proxy: plain http through an HTTP proxy (absolute-form, with Basic auth)', async () => {
  const port = await startTarget();
  const auth = 'Basic ' + Buffer.from('bob:s3cret').toString('base64');
  const px = await startHttpProxy({ auth });
  servers.push(px.server);
  const r = await proxyFetch(`http://bob:s3cret@127.0.0.1:${px.port}`, `http://127.0.0.1:${port}/v1/chat?x=1`, { method: 'POST', headers: { authorization: 'Bearer k', 'content-type': 'application/json' }, body: '{"hi":1}' });
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('x-test'), 'yes');
  const j = await r.json();
  assert.deepEqual([j.method, j.path, j.auth, j.body], ['POST', '/v1/chat?x=1', 'Bearer k', '{"hi":1}']);
  assert.equal(px.seen.at(-1).kind, 'absolute');
  const denied = await proxyFetch(`http://127.0.0.1:${px.port}`, `http://127.0.0.1:${port}/`, {});
  assert.equal(denied.status, 407);
});

test('proxy: https through an HTTP CONNECT tunnel, streamed body', async () => {
  const port = await startTlsTarget();
  const px = await startHttpProxy();
  servers.push(px.server);
  const r = await proxyFetch(`http://127.0.0.1:${px.port}`, `https://localhost:${port}/stream`, {}, { tls: { ca: TEST_CERT } });
  assert.equal(r.status, 200);
  const reader = r.body.getReader();
  let text = '';
  for (;;) { const { value, done } = await reader.read(); if (done) break; text += Buffer.from(value).toString(); }
  assert.match(text, /data: \{"a":1\}[\s\S]*\[DONE\]/);
  assert.equal(px.seen.at(-1).kind, 'connect');
  assert.equal(px.seen.at(-1).target, `localhost:${port}`);
  // a certificate we do not trust is refused, proxy or not
  await assert.rejects(proxyFetch(`http://127.0.0.1:${px.port}`, `https://localhost:${port}/`, {}), /self.signed|certificate/i);
});

test('proxy: SOCKS5 without auth, with user/password, and a wrong password', async () => {
  const port = await startTarget();
  const open = await startSocks5();
  const locked = await startSocks5({ user: 'u', pass: 'p@ss' });
  servers.push(open.server, locked.server);
  const r1 = await proxyFetch(`socks5://127.0.0.1:${open.port}`, `http://127.0.0.1:${port}/a`, {});
  assert.equal((await r1.json()).path, '/a');
  assert.deepEqual([open.seen.at(-1).host, open.seen.at(-1).port], ['127.0.0.1', port]);
  const r2 = await proxyFetch(`socks5://u:${encodeURIComponent('p@ss')}@127.0.0.1:${locked.port}`, `http://localhost:${port}/b`, {});
  assert.equal((await r2.json()).path, '/b');
  assert.equal(locked.seen.at(-1).host, 'localhost', 'host names are resolved by the proxy (socks5h)');
  await assert.rejects(proxyFetch(`socks5://u:wrong@127.0.0.1:${locked.port}`, `http://127.0.0.1:${port}/`, {}), /rejected the user name or password/);
  await assert.rejects(proxyFetch(`socks5://127.0.0.1:${locked.port}`, `http://127.0.0.1:${port}/`, {}), /no supported authentication|wants a user name/);
});

test('proxy: https through SOCKS5', async () => {
  const port = await startTlsTarget();
  const s5 = await startSocks5();
  servers.push(s5.server);
  const r = await proxyFetch(`socks5h://127.0.0.1:${s5.port}`, `https://localhost:${port}/`, {}, { tls: { ca: TEST_CERT } });
  assert.match(await r.text(), /\[DONE\]/);
});

test('proxy: a refused tunnel and an aborted request fail cleanly', async () => {
  const px = await startHttpProxy({ auth: 'Basic nope' });
  servers.push(px.server);
  await assert.rejects(openTunnel(`http://127.0.0.1:${px.port}`, 'example.com', 443), (e) => e.code === 'EPROXYAUTH');
  const slow = http.createServer(() => { /* never answers */ });
  servers.push(slow);
  const sport = await new Promise((r) => slow.listen(0, '127.0.0.1', () => r(slow.address().port)));
  const open = await startSocks5();
  servers.push(open.server);
  const ac = new AbortController();
  setTimeout(() => ac.abort(new Error('connect timeout')), 100);
  await assert.rejects(proxyFetch(`socks5://127.0.0.1:${open.port}`, `http://127.0.0.1:${sport}/`, { signal: ac.signal }), /connect timeout/);
});

// ---------- chains ----------

test('chains: definitions are normalised and names validated', () => {
  assert.deepEqual(chainDef(['a/b', ' c ', '']), { models: ['a/b', 'c'], fallback: null });
  assert.deepEqual(chainDef({ models: ['x'], fallback: false }), { models: ['x'], fallback: false });
  assert.deepEqual(chainDef('a/b, c/d e'), { models: ['a/b', 'c/d', 'e'], fallback: null });
  assert.deepEqual(cleanChains({ mycode: ['a/b'], empty: [], strict: { models: ['x'], fallback: false } }), { mycode: ['a/b'], strict: { models: ['x'], fallback: false } });
  assert.throws(() => cleanChains({ 'bad name!': ['a'] }), /Invalid chain name/);
});

test('chains: chain:<name> and auto:<name> resolve to the chain, built-in profiles keep priority', async () => {
  const { resolve, chainEntryMatches } = await import('../src/router.js');
  const t = (slug, id, key = id) => ({ id: `${slug}/${id}#k`, provider: { slug }, model: { id, key } });
  const targets = [t('groq-cloud', 'openai/gpt-oss-120b', 'gpt-oss-120b'), t('cerebras', 'qwen-3-coder-480b')];
  const cfg = { chains: { mycode: ['groq-cloud/openai/gpt-oss-120b', 'cerebras/qwen-3-coder-480b'], coding: ['x/y'], strict: { models: ['a/b'], fallback: false } }, chain_fallback: true, aliases: {} };
  const p = resolve(cfg, 'chain:mycode', targets);
  assert.equal(p.chain, 'mycode');
  assert.equal(p.profile, 'auto', 'falls back to normal routing by default');
  assert.equal(resolve(cfg, 'auto:mycode', targets).chain, 'mycode');
  assert.equal(resolve(cfg, 'auto:coding', targets).profile, 'auto:coding', 'built-in profile wins');
  assert.equal(resolve(cfg, 'chain:coding', targets).chain, 'coding');
  assert.equal(resolve(cfg, 'chain:strict', targets).profile, null, 'per-chain fallback:false');
  assert.equal(resolve({ ...cfg, chain_fallback: false }, 'chain:mycode', targets).profile, null);
  assert.throws(() => resolve(cfg, 'chain:nope', targets), /Unknown chain 'nope'.*mycode/);
  assert.ok(chainEntryMatches('gpt-oss-120b', targets[0]));
  assert.ok(chainEntryMatches('groq-cloud/OpenAI/GPT-OSS-120B', targets[0]));
  assert.ok(!chainEntryMatches('cerebras/openai/gpt-oss-120b', targets[0]));
});

// ---------- retired models ----------

test('catalog: entries flagged as no longer free are left out and reported', async () => {
  const { buildIndex } = await import('../src/catalog.js');
  const idx = buildIndex({ providers: [{ slug: 'p', name: 'P', base_url: 'https://p.example/v1', models: [
    { id: 'live', name: 'Live', tools: true, max_output_tokens: 8192 },
    { id: 'paid-now', free: false }, { id: 'old', status: 'retired' }, { id: 'gone', retired: true },
  ] }] }, 'test');
  assert.deepEqual(idx.models.map((m) => m.id), ['live']);
  assert.equal(idx.models[0].tools, true);
  assert.equal(idx.models[0].maxOutput, 8192);
  assert.deepEqual(idx.retired.map((m) => m.id).sort(), ['gone', 'old', 'paid-now']);
});

test('retired: a model that leaves the live catalog is retired, and comes back if listed again', async () => {
  const st = await import('../src/state.js');
  assert.equal(st.noteCatalogChange(new Set(['p|a', 'p|b']), new Set(['p|a']), { 'p|b': 'Model B' }), 1);
  assert.equal(st.isRetired('p', 'b'), true);
  assert.equal(st.isRetired('p', 'a'), false);
  assert.equal(st.retiredList().find((r) => r.model === 'b').name, 'Model B');
  st.noteCatalogChange(new Set(['p|a']), new Set(['p|a', 'p|b']));
  assert.equal(st.isRetired('p', 'b'), false);
  st.noteCatalogChange(new Set(), new Set(['p|a']), {}, ['p|c']);
  assert.equal(st.isRetired('p', 'c'), true);
});

// ---------- catalog refresh ----------

test('catalog refresh: a huge or invalid refresh_hours never makes a 1 ms timer', async () => {
  const { refreshHours } = await import('../src/catalog.js');
  assert.equal(refreshHours({}), 6);
  assert.equal(refreshHours({ catalog: { refresh_hours: 12 } }), 12);
  assert.equal(refreshHours({ catalog: { refresh_hours: 8760 } }), 168);
  assert.equal(refreshHours({ catalog: { refresh_hours: '24h' } }), 6);
  assert.equal(refreshHours({ catalog: { refresh_hours: 0 } }), 1);
  assert.ok(refreshHours({ catalog: { refresh_hours: 1e12 } }) * 3600e3 < 2 ** 31 - 1);
});

test('catalog refresh: simultaneous and repeated calls make one request', async () => {
  let hits = 0;
  const body = JSON.stringify({ schema_version: 2, generated_at: new Date().toISOString(), providers: [{ slug: 'p', name: 'P', base_url: 'https://p.example/v1', models: [{ id: 'm', name: 'M' }] }] });
  const srv = http.createServer((req, res) => { hits++; setTimeout(() => { res.setHeader('content-type', 'application/json'); res.end(body); }, 30); });
  servers.push(srv);
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const { refreshCatalog, catalogStatus } = await import('../src/catalog.js');
  const cfg = { catalog: { url: `http://127.0.0.1:${srv.address().port}/catalog.json` } };
  await Promise.all(Array.from({ length: 20 }, () => refreshCatalog(cfg)));
  assert.equal(hits, 1, 'calls made during a fetch share it');
  for (let i = 0; i < 20; i++) await refreshCatalog(cfg);
  assert.equal(hits, 1, 'automatic refreshes are at least a minute apart');
  await refreshCatalog(cfg, { manual: true });
  assert.equal(hits, 2, 'free-llm update and the dashboard button still fetch');
  assert.equal(catalogStatus().last_error, null);
  assert.equal(catalogStatus().models, 1);
});

// ---------- 1.5.0: update notice, upgrade, catalog User-Agent ----------
test('compareVersions orders releases', async () => {
  const { compareVersions } = await import('../src/util.js');
  assert.equal(compareVersions('1.5.0', '1.4.2'), 1);
  assert.equal(compareVersions('1.4.2', '1.4.10'), -1);
  assert.equal(compareVersions('v1.5.0', '1.5.0'), 0);
  assert.equal(compareVersions('garbage', '0.0.0'), 0);
});

test('the catalog User-Agent says version, system, Node major and install method, nothing else', async () => {
  const { catalogUserAgent, VERSION } = await import('../src/util.js');
  const ua = catalogUserAgent('installer', {});
  assert.match(ua, new RegExp(`^free-llm-router/${VERSION.replace(/\./g, '\\.')} \\(${process.platform}; node \\d+; installer; \\+https://free-llm\\.com/router\\)$`));
  assert.match(catalogUserAgent('../../etc', {}), /; other; /);
  assert.equal(catalogUserAgent('npm', { FREE_LLM_UA: 'minimal' }), `free-llm-router/${VERSION} (+https://free-llm.com/router)`);
});

test('updateInfo: a newer release in the catalog is announced, junk is ignored', async () => {
  const { updateInfo } = await import('../src/update.js');
  const { VERSION } = await import('../src/util.js');
  assert.equal(updateInfo({ latest: '99.0.0' }).available, true);
  assert.equal(updateInfo({ latest: VERSION }).available, false);
  assert.equal(updateInfo({ latest: '0.0.1' }).available, false);
  assert.equal(updateInfo(null).available, false);
  assert.equal(updateInfo({ latest: '99.0.0; rm -rf' }).latest, null);
  assert.match(updateInfo({ latest: '99.0.0', notes_url: 'https://evil.example/x' }).notes_url, /^https:\/\/github\.com\/nejib1\/Free-LLM\//);
});

test('free-llm upgrade swaps the installed files and refuses other kinds of install', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const path = await import('node:path');
  const { spawnSync } = await import('node:child_process');
  const { upgradeInstall, installMethod } = await import('../src/update.js');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fl-upg-'));
  const mk = (root, version) => {
    fs.mkdirSync(path.join(root, 'router', 'bin'), { recursive: true });
    fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'free-llm', version }));
    fs.writeFileSync(path.join(root, 'router', 'bin', 'free-llm.js'), `// ${version}\n`);
  };
  const app = path.join(dir, 'home', 'app');
  mk(app, '1.0.0');
  // not marked as an installer install: refused
  let r = await upgradeInstall({ url: path.join(dir, 'none.tgz'), root: app });
  assert.equal(r.ok, false);
  assert.match(r.error, /not installed by the installer/);
  fs.writeFileSync(path.join(app, '.install-method'), 'installer\n');
  assert.equal(installMethod(app), 'installer');
  // a release archive, as npm pack makes it
  mk(path.join(dir, 'src', 'package'), '9.9.9');
  const tgz = path.join(dir, 'free-llm.tgz');
  assert.equal(spawnSync('tar', ['-czf', tgz, '-C', path.join(dir, 'src'), 'package']).status, 0);
  r = await upgradeInstall({ url: tgz, root: app });
  assert.deepEqual(r, { ok: true, version: '9.9.9' });
  assert.equal(JSON.parse(fs.readFileSync(path.join(app, 'package.json'), 'utf8')).version, '9.9.9');
  assert.equal(fs.readFileSync(path.join(app, '.install-method'), 'utf8').trim(), 'installer');
  assert.deepEqual(fs.readdirSync(path.join(dir, 'home')), ['app']);
  // a broken archive leaves the install as it was
  fs.writeFileSync(path.join(dir, 'bad.tgz'), 'not a tarball');
  r = await upgradeInstall({ url: path.join(dir, 'bad.tgz'), root: app });
  assert.equal(r.ok, false);
  assert.equal(JSON.parse(fs.readFileSync(path.join(app, 'package.json'), 'utf8')).version, '9.9.9');
  assert.deepEqual(fs.readdirSync(path.join(dir, 'home')), ['app']);
  fs.rmSync(dir, { recursive: true, force: true });
});

// ---------- 1.6.0: activity summary (request outcomes, paused providers) ----------
test('request outcomes: served, rescued and switches are counted once per request', async () => {
  const st = await import('../src/state.js');
  const before = st.outcomesToday() || { asked: 0, served: 0, rescued: 0, switches: 0 };
  st.recordOutcome(true, 0);
  st.recordOutcome(true, 2);
  st.recordOutcome(false, 3);
  const o = st.outcomesToday();
  assert.equal(o.asked - before.asked, 3);
  assert.equal(o.served - before.served, 2);
  assert.equal(o.rescued - before.rescued, 1);
  assert.equal(o.switches - before.switches, 2, 'switches of a failed request did not avoid an error');
});

test('unavailableInfo gives the reason, a stable kind and the time the pause ends', async () => {
  const st = await import('../src/state.js');
  assert.equal(st.unavailableInfo('act-prov', 'm1', 'k1'), null);
  st.recordFailure('act-prov', 'm1', 'k1', 'quota', { retryAfterMs: 3600e3 });
  const i = st.unavailableInfo('act-prov', 'm1', 'k1');
  assert.equal(i.kind, 'quota');
  assert.match(i.reason, /^cooling down \(quota/);
  assert.ok(i.until > Date.now() + 3500e3 && i.until < Date.now() + 3700e3);
  assert.equal(st.unavailableReason('act-prov', 'm1', 'k1'), i.reason);
  st.recordFailure('act-prov', 'm2', 'k1', 'gone');
  assert.equal(st.unavailableInfo('act-prov', 'm2', 'k1').kind, 'retired');
  st.recordFailure('act-prov2', 'm1', 'k9', 'auth', { message: 'invalid api key' });
  assert.equal(st.unavailableInfo('act-prov2', 'm1', 'k9').kind, 'key');
});

test('pausedProviders lists a provider only when every route is paused', async () => {
  const { pausedProviders } = await import('../src/usage.js');
  const T = (slug, model, key = 'k') => ({ provider: { slug, name: slug.toUpperCase() }, model: { id: model }, key: { id: key } });
  const targets = [T('a', 'm1'), T('a', 'm2'), T('b', 'm1'), T('b', 'm2'), T('c', 'm1')];
  const paused = {
    'a|m1': { reason: 'cooling down (quota)', kind: 'quota', until: 5000 },
    'a|m2': { reason: 'cooling down (quota)', kind: 'quota', until: 3000 },
    'b|m1': { reason: 'rate limit reached', kind: 'rate_limit', until: 1000 }, // b/m2 still answers
  };
  const out = pausedProviders(targets, (p, m) => paused[`${p}|${m}`] || null);
  assert.deepEqual(out, [{ slug: 'a', name: 'A', kind: 'quota', reason: 'cooling down (quota)', until: 3000, routes: 2 }]);
  assert.deepEqual(pausedProviders([], () => null), []);
});

test('a key refused when tested is skipped until it is tested again', async () => {
  const st = await import('../src/state.js');
  assert.equal(st.unavailableInfo('prov-x', 'm1', 'k1'), null);
  st.markKeyRejected('prov-x', 'k1', 'Invalid API key');
  const info = st.unavailableInfo('prov-x', 'm1', 'k1');
  assert.equal(info.kind, 'key');
  assert.match(info.reason, /Invalid API key/);
  st.clearKeyState('prov-x', 'k1');
  assert.equal(st.unavailableInfo('prov-x', 'm1', 'k1'), null);
});

#!/usr/bin/env node
// Free-LLM Router — command line.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import readline from 'node:readline/promises';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const major = Number(process.versions.node.split('.')[0]);
if (major < 18) {
  console.error(`Free-LLM Router needs Node.js 18 or newer (you have ${process.versions.node}). Get it at https://nodejs.org`);
  process.exit(1);
}

const HERE = path.dirname(fileURLToPath(import.meta.url));
const { loadConfig, saveConfig, configExists, addKey, removeKey, providerKeys, providerCfg, providerAccountId, hostOf, PATHS, STRATEGIES, CHAIN_NAME_RE, chainDef } = await import('../src/config.js');
const { loadCatalog, catalog, catalogStatus, refreshCatalog, refreshHours, recommendScore, routerUpdate } = await import('../src/catalog.js');
const { upgradeInstall, installMethod, upgradeHint } = await import('../src/update.js');
const st = await import('../src/state.js');
const { runChat, allTargets, listModels, PROFILES, describeChain } = await import('../src/router.js');
const { parseProxy, proxyFor, redact } = await import('../src/proxy.js');
const { usageReport } = await import('../src/usage.js');
const { testKey } = await import('../src/upstream.js');
const { AGENTS, snippets, urls, sshTunnelHint } = await import('../src/setup.js');
const { VERSION, sleep, fmtMs } = await import('../src/util.js');
const { completionScript, providerSlugs, SHELLS } = await import('../src/completion.js');

// ---------- tiny terminal helpers ----------
const color = process.stdout.isTTY && !process.env.NO_COLOR;
const c = (code) => (s) => (color ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const bold = c('1'), dim = c('2'), green = c('32'), yellow = c('33'), red = c('31'), cyan = c('36'), magenta = c('35');
const out = (...a) => console.log(...a);
const outJson = (v) => out(JSON.stringify(v, null, 2));
// `free-llm … | head` closes the pipe early: stop quietly instead of crashing.
process.stdout.on('error', (e) => { if (e.code === 'EPIPE') process.exit(0); });

const argv = process.argv.slice(2);
const flags = {};
const pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--') { pos.push(...argv.slice(i + 1)); break; }
  if (a.startsWith('--')) {
    const [k, v] = a.slice(2).split('=');
    if (v !== undefined) flags[k] = v;
    else if (argv[i + 1] && !argv[i + 1].startsWith('-') && ['port', 'host', 'label', 'account-id', 'model', 'days', 'provider'].includes(k)) flags[k] = argv[++i];
    else flags[k] = true;
  } else if (a === '-h') flags.help = true;
  else if (a === '-v') flags.version = true;
  else pos.push(a);
}
const cmd = pos.shift();

const SIGNUP = { no: green('no card'), registration: cyan('email sign-up'), phone_verification: yellow('phone check'), credit_card: red('card required') };

async function ensureCatalog(cfg) {
  try { await loadCatalog(cfg); } catch (e) { out(red(`Could not load the model catalog: ${e.message}`)); process.exit(1); }
  return catalog();
}

async function routerRunning(cfg) {
  try {
    const r = await fetch(`${urls(cfg).root}/health`, { signal: AbortSignal.timeout(1500) });
    return r.ok;
  } catch { return false; }
}

function which(bin) {
  const r = spawnSync(process.platform === 'win32' ? 'where' : 'which', [bin], { encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim().split('\n')[0] : null;
}

function findProvider(cat, q) {
  if (!q) return null;
  const s = q.toLowerCase();
  if (cat.providers.has(s)) return cat.providers.get(s);
  const alias = { groq: 'groq-cloud', gemini: 'google-ai-studio', google: 'google-ai-studio', mistral: 'mistral-ai', nvidia: 'nvidia-nim', cloudflare: 'cloudflare-workers-ai', zai: 'z-ai', glm: 'z-ai', hf: 'huggingface-inference', huggingface: 'huggingface-inference', qwen: 'qwen-alibaba', together: 'together-ai', fireworks: 'fireworks-ai', llm7: 'llm7-io', kilo: 'kilo-gateway', vercel: 'vercel-ai-gateway', ovh: 'ovh-ai' };
  if (alias[s] && cat.providers.has(alias[s])) return cat.providers.get(alias[s]);
  return [...cat.providers.values()].find((p) => p.slug.startsWith(s) || p.name.toLowerCase().startsWith(s)) || null;
}

/** Providers whose slug or name looks like what was typed (for "did you mean"). */
function suggestProviders(cat, q) {
  const s = String(q).toLowerCase().replace(/[^a-z0-9]/g, '');
  if (s.length < 2) return [];
  const norm = (x) => x.toLowerCase().replace(/[^a-z0-9]/g, '');
  return [...cat.providers.values()]
    .filter((p) => p.usable && (norm(p.slug).includes(s) || norm(p.name).includes(s) || s.includes(norm(p.slug)) || norm(p.slug).slice(0, 3) === s.slice(0, 3)))
    .slice(0, 5);
}

/** Show enough of a key to recognise it, never the whole thing. */
function maskKey(v) {
  return v.length > 12 ? `${v.slice(0, 4)}…${v.slice(-4)}` : `${v.slice(0, 2)}…`;
}

/** Best providers to sign up for first (same score as the dashboard). */
function recommended(cat, n = 10) {
  return [...cat.providers.values()]
    .map((p) => ({ p, s: recommendScore(p) }))
    .filter((x) => x.s >= 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((x) => x.p);
}

async function testProviderKey(cfg, prov, keyId) {
  const value = providerKeys(cfg, prov.slug, hostOf(prov.base)).find((k) => k.id === keyId)?.value;
  if (!value) return { ok: false, ms: 0, error: 'key blocked: the provider address changed since you added it (see free-llm doctor)' };
  const model = prov.models.find((m) => m.kind === 'chat') || prov.models[0];
  return testKey({ provider: prov, model, key: { id: keyId, value, anonymous: false }, accountId: providerAccountId(cfg, prov.slug), proxy: proxyFor(cfg, prov.slug) });
}

// ---------- commands ----------

function help() {
  out(`
${bold('⚡ Free-LLM Router')} ${dim(VERSION)} — all the free LLM APIs behind one endpoint.
${dim('Your app talks to one address; the router picks a free model, and switches to another one the moment a provider is busy or out of quota.')}

${bold('Start')}
  free-llm                      first run: guided setup, then start the router
  free-llm start [--port 4000] [--host 127.0.0.1] [--open] [--daemon]
  free-llm stop                 stop a background router
  free-llm status [--json]      is it running? usage today

${bold('Keys & providers')}
  free-llm providers [--all] [--json]  best free providers to sign up for (with links)
  free-llm keys                 list your keys
  free-llm keys add <provider> <key> [--label x] [--account-id id]
  free-llm keys remove <provider> [key-id]
  free-llm keys test [provider] check that your keys work

${bold('Use it')}
  free-llm setup <agent> [--default] [--remove]   claude | codex | opencode | aider | crush | all
  free-llm launch <agent> [-- args]               run claude / codex / opencode / aider / qwen / goose / crush on free models
  free-llm connect [tool]       copy-paste settings: cline, roo, kilo, continue, zed, goose, crush,
                                gemini, openwebui, librechat, cursor, jetbrains, SDKs…
  free-llm chat ["question"] [--model auto:coding]   quick chat in the terminal
  free-llm models [--all] [--ready] [--json]  models (--ready: only those that can answer right now)
  free-llm chain add <name> <provider/model>…  your own fallback order, used as model chain:<name>
  free-llm chain list [--json] | chain rm <name>   [--no-fallback: never go beyond the chain]
  free-llm usage [--days 7] [--json]   tokens per provider and model, today vs free daily limits

${bold('Maintenance')}
  free-llm doctor               diagnose problems
  free-llm update               refresh the model catalog now (it also refreshes on its own)
  free-llm upgrade              install the newest router version (keys and settings are kept)
  free-llm service install      start automatically at login, in the background (uninstall to undo)
  free-llm config               where files live, current settings
  free-llm proxy [set <url> [--provider p] | off [--provider p]]   outgoing HTTP(S)/SOCKS5 proxy
  free-llm completion <shell>   tab completion: bash | zsh | fish (e.g. source <(free-llm completion bash))

Model names you can send: ${Object.keys(PROFILES).join(', ')}, chain:<name>, any model id (e.g. deepseek-v4-flash) or provider/model.
Docs: https://free-llm.com/router · Catalog: https://free-llm.com
`);
}

/** One real question, answered by whatever free model is up: proof that the install works. */
async function firstAnswer(cfg) {
  st.loadState();
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 30000);
  const started = Date.now();
  let text = '';
  let meta = null;
  try {
    for await (const ev of runChat(cfg, { model: 'auto:fast', messages: [{ role: 'user', content: 'Say hello and tell me one fun fact, in two short sentences.' }], stream: true, max_tokens: 200 }, { stream: true, endpoint: 'cli', signal: ac.signal })) {
      if (ev.t === 'meta') meta = ev;
      if (ev.t === 'text') text += ev.v;
    }
  } catch (e) {
    return { ok: false, error: ac.signal.aborted ? 'no free model answered within 30 seconds' : e.message };
  } finally {
    clearTimeout(timer);
  }
  text = text.replace(/\s+/g, ' ').trim();
  return text ? { ok: true, text, served: `${meta?.provider}/${meta?.model}`, ms: Date.now() - started } : { ok: false, error: 'the model sent an empty answer' };
}

/** Can a browser be opened from here? (not over SSH, not on a server without a display) */
function canOpenBrowser() {
  if (process.env.SSH_CONNECTION || process.env.SSH_TTY) return false;
  if (process.platform === 'win32' || process.platform === 'darwin') return true;
  return Boolean(process.env.DISPLAY || process.env.WAYLAND_DISPLAY);
}

/** Can the router be started at login on this system? */
function serviceSupported() {
  if (process.platform === 'win32') return Boolean(process.env.APPDATA);
  if (process.platform === 'darwin') return true;
  if (process.platform === 'linux') return spawnSync('systemctl', ['--user', 'show-environment'], { stdio: 'ignore' }).status === 0;
  return false;
}

const yes = (answer, dflt) => { const a = answer.trim().toLowerCase(); return a ? ['y', 'yes', 'o', 'oui', 's', 'si', 'j', 'ja'].includes(a) : dflt; };

async function askKeys(rl, cfg, cat, recs) {
  out(bold('\nBest free providers to start with:'));
  recs.forEach((p, i) => {
    out(`  ${cyan(String(i + 1).padStart(2))}. ${bold(p.name.padEnd(26))} ${(SIGNUP[p.signup] || '').padEnd(color ? 24 : 15)} ${dim(p.helpUrl)}`);
  });
  out(dim('\n  (the link shows exactly how to get the key; full list: free-llm providers)\n'));
  for (const p of recs) {
    const has = providerKeys(cfg, p.slug).length;
    if (has) { out(`  ${green('✓')} ${p.name}: key already saved`); continue; }
    const ans = (await rl.question(`  Paste your ${bold(p.name)} key ${dim(`(stays here, only sent to ${hostOf(p.base) || 'the provider'} · Enter to skip)`)}: `)).trim();
    if (!ans) continue;
    if (p.needs.includes('account_id')) {
      const acc = (await rl.question(`    ${p.name} account ID: `)).trim();
      if (acc) providerCfg(cfg, p.slug).account_id = acc;
    }
    const id = addKey(cfg, p.slug, ans, 'setup');
    saveConfig(cfg);
    process.stdout.write(dim('    testing… '));
    const r = await testProviderKey(cfg, p, id);
    out(r.ok ? green(`works (${fmtMs(r.ms)})`) : red(`problem: ${r.error}`));
  }
  const more = (await rl.question(`\n  Add a key for another provider? ${dim('(type its name, or Enter to continue)')}: `)).trim();
  if (more) {
    const p = findProvider(cat, more);
    if (!p) out(yellow(`  Unknown provider "${more}". See: free-llm providers --all`));
    else {
      const k = (await rl.question(`  ${p.name} key: `)).trim();
      if (k) { const id = addKey(cfg, p.slug, k, 'setup'); saveConfig(cfg); const r = await testProviderKey(cfg, p, id); out(r.ok ? green('  works') : red(`  problem: ${r.error}`)); }
    }
  }
}

/**
 * First run. Shows a real answer before asking for anything, then three short
 * questions. Returns true when the router was left running in the background.
 */
async function onboarding({ keysOnly = false } = {}) {
  const cfg = loadConfig();
  const cat = await ensureCatalog(cfg);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const hasGuest = [...cat.providers.values()].some((p) => p.usable && p.anonymousKey !== null);
  const recs = recommended(cat, 8);
  out(`
${bold('⚡ Welcome to Free-LLM Router')} ${dim(VERSION)}

One local address that works like the OpenAI and Anthropic APIs. Behind it, the router
picks a ${green('free')} model that is up, and switches the moment a provider is slow or out of quota.

${green('🔒 Local and private.')} Keys stay on this computer, encrypted, and each one is only sent to
its own provider. No account, no tracking. ${dim('Code: github.com/nejib1/Free-LLM')}
`);
  if (keysOnly) {
    await askKeys(rl, cfg, cat, recs);
    rl.close();
    saveConfig(cfg);
    return false;
  }

  let works = false;
  if (hasGuest) {
    out(bold('Checking that it works, before any key or sign-up…'));
    out(`  ${dim('You    ')} Say hello and tell me one fun fact, in two short sentences.`);
    process.stdout.write(`  ${dim('Model  ')} ${dim('…')}`);
    const r = await firstAnswer(cfg);
    process.stdout.write(color ? '\r\x1b[K' : '\n');
    if (r.ok) {
      works = true;
      out(`  ${dim('Model  ')} ${r.text.length > 300 ? r.text.slice(0, 300) + '…' : r.text}`);
      out(`  ${green('✓ It works.')} ${dim(`Answered by ${r.served} in ${fmtMs(r.ms)}, with no key at all (guest mode).`)}\n`);
    } else {
      out(`  ${yellow('No answer yet')} ${dim(`(${r.error})`)}. The no-key models are busy right now: a free key fixes that.\n`);
    }
  } else {
    out(`${yellow('One thing is needed:')} a free key from at least one provider. Most take a minute and no credit card.`);
  }

  if (!works) await askKeys(rl, cfg, cat, recs);
  else {
    out(dim('  Guest mode is shared and slow. A few free keys (a minute each, most need no card) unlock dozens of strong models.'));
    if (yes(await rl.question(`  Add free keys now? ${dim('You can also do it later in the dashboard. [y/N]')} `), false)) await askKeys(rl, cfg, cat, recs);
  }

  const agents = ['claude', 'codex', 'opencode', 'aider'].filter((a) => which(a));
  if (agents.length) {
    out(`\n${bold('Coding tools found on this computer:')} ${agents.map((a) => AGENTS[a].name).join(', ')}`);
    for (const a of agents) {
      if (yes(await rl.question(`  Make ${bold(AGENTS[a].name)} use free models? ${dim('(a backup of its settings is kept) [y/N]')} `), false)) {
        const r = AGENTS[a].apply(cfg, {});
        out(`  ${green('✓')} ${r.note} ${dim(`(${r.file}, backup in ${PATHS.backups})`)}`);
      }
    }
  }

  let background = false;
  if (serviceSupported()) {
    out('');
    if (yes(await rl.question(`  Keep the router running in the background and start it when you log in? ${dim('(undo: free-llm service uninstall) [Y/n]')} `), true)) {
      saveConfig(cfg);
      background = await serviceInstall(cfg, { quiet: true });
      if (!background) out(yellow('  Could not set that up here; the router will run in this window instead.'));
    }
  }
  rl.close();
  saveConfig(cfg);
  if (!background) {
    out(`\n${green('All set.')} Starting the router…  ${dim('(next time just run: free-llm)')}\n`);
    if (canOpenBrowser()) flags.open = true;
    return false;
  }
  for (let i = 0; i < 40 && !(await routerRunning(cfg)); i++) await sleep(250);
  if (!(await routerRunning(cfg))) {
    out(yellow(`\nThe background router is not answering yet (see ${path.join(PATHS.home, 'router.log')}). Starting it in this window instead…\n`));
    if (canOpenBrowser()) flags.open = true;
    return false;
  }
  const u = urls(cfg);
  const opened = canOpenBrowser();
  if (opened) openUrl(u.root);
  out(`
${green(bold('✓ Free-LLM Router is running in the background.'))} ${dim('You can close this window.')}

  Dashboard   ${cyan(u.root)}${opened ? dim('   (opening in your browser)') : ''}
  OpenAI API  ${u.v1}
  API key     ${cfg.api_key}
  Model       auto ${dim('(or auto:coding, auto:fast, auto:smart)')}

  ${bold('Next')}  add free keys in the dashboard for speed · ${bold('free-llm setup claude')} (codex, opencode, aider)
        ${dim('free-llm status · free-llm stop · free-llm help')}
`);
  return true;
}

async function startDaemon(cfg, { quiet = false } = {}) {
  fs.mkdirSync(PATHS.home, { recursive: true });
  const logFile = path.join(PATHS.home, 'router.log');
  const fd = fs.openSync(logFile, 'a');
  const args = [path.join(HERE, 'free-llm.js'), 'start'];
  if (flags.port) args.push('--port', String(flags.port));
  if (flags.host) args.push('--host', String(flags.host));
  const child = spawn(process.execPath, args, { detached: true, windowsHide: true, stdio: ['ignore', fd, fd], env: process.env });
  child.unref();
  for (let i = 0; i < 40; i++) { await sleep(250); if (await routerRunning(cfg)) break; }
  const up = await routerRunning(cfg);
  if (!quiet) out(up ? green(`Router started in the background → ${urls(cfg).root}`) : red(`Router did not start — see ${logFile}`));
  return up;
}

async function cmdStart() {
  const base = loadConfig();
  // Remember an explicit --port/--host: setup/status/launch must point at the same address.
  if ((flags.port && Number(flags.port) !== base.port) || (flags.host && flags.host !== base.host)) {
    if (flags.port) base.port = Number(flags.port);
    if (flags.host) base.host = flags.host;
    saveConfig(base);
  }
  const cfg = base;
  if (await routerRunning(cfg)) {
    out(green(`The router is already running → ${urls(cfg).root}`) + dim('   (free-llm status · free-llm stop)'));
    if (flags.open) openUrl(urls(cfg).root);
    return;
  }
  if (flags.daemon) {
    await startDaemon(cfg);
    return;
  }
  const { startServer } = await import('../src/server.js');
  try {
    const { cfg: live } = await startServer({ port: flags.port, host: flags.host });
    if (flags.open) openUrl(urls(live).root);
  } catch (e) {
    if (e.code === 'EADDRINUSE') out(red(`Port ${flags.port || cfg.port} is already used by another program. Try: free-llm start --port 4100`));
    else out(red(e.stack || e.message));
    process.exit(1);
  }
}

function openUrl(u) {
  const opener = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'cmd' : 'xdg-open';
  const args = process.platform === 'win32' ? ['/c', 'start', '', u] : [u];
  try { spawn(opener, args, { detached: true, stdio: 'ignore' }).unref(); } catch { /* headless */ }
}

async function cmdStop() {
  let pid = null;
  try { pid = Number(fs.readFileSync(PATHS.pid, 'utf8')); } catch { /* none */ }
  if (!pid) { out('No background router found.'); return; }
  try { process.kill(pid, 'SIGTERM'); out(green('Router stopped.')); } catch { out('Router was not running.'); }
  try { fs.unlinkSync(PATHS.pid); } catch { /* ignore */ }
}

async function cmdStatus() {
  const cfg = loadConfig();
  const up = await routerRunning(cfg);
  const r = up ? await fetch(`${urls(cfg).root}/admin/api/status`, { headers: { authorization: `Bearer ${cfg.api_key}` } }).then((x) => x.json()) : null;
  if (flags.json) {
    outJson(r ? { running: true, version: r.version, root_url: r.root_url, models: r.models, targets: r.targets, healthy_targets: r.healthy_targets, guest_mode: r.guest_mode, update: r.update || null, today: r.today, catalog: r.catalog, strategy: r.strategy } : { running: false, root_url: urls(cfg).root });
    return;
  }
  out(`${bold('Router')}      ${up ? green('running') : red('not running')}  ${dim(urls(cfg).root)}`);
  if (!up) { out(dim('Start it with: free-llm start   (or free-llm start --daemon)')); return; }
  out(`${bold('Models')}      ${r.models} usable (${r.healthy_targets}/${r.targets} routes healthy)${r.guest_mode ? yellow('  — guest mode, add keys for speed') : ''}`);
  out(`${bold('Today')}       ${r.today.requests} requests · ${r.today.ok} ok · ${r.today.fail} retried · ${r.today.tokens.toLocaleString()} tokens`);
  out(`${bold('Catalog')}     ${r.catalog.providers} providers, ${r.catalog.models} models — ${r.catalog.source}`);
  out(`${bold('Strategy')}    ${r.strategy}`);
  if (r.update?.available) out(`${bold('Update')}      ${yellow(`version ${r.update.latest} is out`)} (you have ${r.version})  ${dim(r.update.command)}`);
  const tunnel = sshTunnelHint(cfg);
  if (tunnel) out(`${bold('SSH tunnel')}  ${tunnel.command}  ${dim(`→ ${tunnel.url}`)}`);
}

async function cmdProviders() {
  const cfg = loadConfig();
  const cat = await ensureCatalog(cfg);
  const list = flags.all ? [...cat.providers.values()].filter((p) => p.usable).sort((a, b) => a.name.localeCompare(b.name)) : recommended(cat, 15);
  if (flags.json) {
    outJson({ providers: list.map((p) => ({ slug: p.slug, name: p.name, signup: p.signup, chat_models: p.models.filter((m) => m.kind === 'chat').length, help_url: p.helpUrl, guest: p.anonymousKey !== null, has_key: providerKeys(cfg, p.slug).length > 0 })) });
    return;
  }
  out(bold(flags.all ? `All ${list.length} providers the router can use:` : 'Best free providers to sign up for:'));
  for (const p of list) {
    const has = providerKeys(cfg, p.slug).length ? green(' ✓ key saved') : p.anonymousKey !== null ? dim(' (guest access)') : '';
    const chat = p.models.filter((m) => m.kind === 'chat').length;
    out(`  ${bold(p.name.padEnd(28))} ${(SIGNUP[p.signup] || p.signup || '').padEnd(color ? 24 : 15)} ${String(chat).padStart(3)} ${chat === 1 ? 'model ' : 'models'}  ${dim(p.helpUrl)}${has}`);
  }
  out(dim(`\nAdd one:  free-llm keys add <provider> <key>     (e.g. free-llm keys add groq gsk_…)`));
  if (!flags.all) out(dim('More:     free-llm providers --all'));
}

async function cmdKeys() {
  const cfg = loadConfig();
  const cat = await ensureCatalog(cfg);
  const sub = pos.shift();
  if (!sub || sub === 'list') {
    const rows = Object.entries(cfg.providers).filter(([, v]) => v.keys?.length || v.account_id);
    if (!rows.length) { out('No keys yet. Run ' + bold('free-llm providers') + ' to see where to get free ones.'); return; }
    for (const [slug, v] of rows) {
      const name = cat.providers.get(slug)?.name || slug;
      for (const k of providerKeys(cfg, slug)) out(`  ${bold(name.padEnd(26))} ${dim(k.id)}  ${maskKey(k.value)}  ${dim(k.label)}${v.enabled === false ? red(' (disabled)') : ''}`);
    }
    return;
  }
  if (sub === 'add') {
    const name = pos.shift();
    const p = findProvider(cat, name);
    const key = pos.shift();
    if (name && !p) {
      out(red(`Unknown provider "${name}".`));
      const near = suggestProviders(cat, name);
      if (near.length) out(`Did you mean: ${near.map((x) => bold(x.slug)).join(', ')}?`);
      out(dim('See the list: free-llm providers --all'));
      process.exit(1);
    }
    if (!p || (!key && !flags['account-id'])) { out(red('Usage: free-llm keys add <provider> <key> [--account-id id]')); process.exit(1); }
    if (flags['account-id']) providerCfg(cfg, p.slug).account_id = String(flags['account-id']);
    let id = null;
    if (key) id = addKey(cfg, p.slug, key, flags.label || '');
    saveConfig(cfg);
    out(green(`Saved for ${p.name}.`));
    if (id && p.usable) {
      process.stdout.write(dim('Testing… '));
      const r = await testProviderKey(cfg, p, id);
      out(r.ok ? green(`works (${fmtMs(r.ms)})`) : red(`problem: ${r.error}`));
      if (!r.ok && !flags.force) {
        // A key the provider refuses would only cost a failed attempt on every request.
        removeKey(cfg, p.slug, id);
        saveConfig(cfg);
        out(yellow(`Not kept: ${p.name} refused this key. Check it for a missing character, or create a new one: ${p.helpUrl}`));
        out(dim('(to keep it anyway: add --force)'));
        process.exit(1);
      }
    }
    out(dim(`🔒 Stored encrypted on this computer only; it will only ever be sent to ${hostOf(p.base) || p.name}.`));
    if (await routerRunning(cfg)) out(dim('The running router picks it up within seconds — no restart needed.'));
    return;
  }
  if (sub === 'remove' || sub === 'rm') {
    const p = findProvider(cat, pos.shift());
    if (!p) { out(red('Usage: free-llm keys remove <provider> [key-id]')); process.exit(1); }
    removeKey(cfg, p.slug, pos.shift());
    saveConfig(cfg);
    out(green(`Removed ${p.name} key(s).`));
    return;
  }
  if (sub === 'test') {
    const only = pos.shift();
    const slugs = Object.keys(cfg.providers).filter((s) => !only || s === findProvider(cat, only)?.slug);
    for (const slug of slugs) {
      const p = cat.providers.get(slug);
      if (!p) continue;
      for (const k of providerKeys(cfg, slug)) {
        const r = await testProviderKey(cfg, p, k.id);
        out(`  ${r.ok ? green('✓') : red('✗')} ${p.name.padEnd(26)} ${dim(k.id)} ${r.ok ? fmtMs(r.ms) : red(r.error)}`);
      }
    }
    return;
  }
  out(red(`Unknown: keys ${sub}`));
}

async function cmdModels() {
  const cfg = loadConfig();
  await ensureCatalog(cfg);
  st.loadState();
  const list = listModels(cfg, { all: Boolean(flags.all), ready: Boolean(flags.ready) });
  if (flags.json) { outJson(list); return; }
  const data = list.data;
  out(bold('Profiles') + dim(' (send these as the model name)'));
  for (const m of data.filter((x) => x.id.startsWith('auto') || x.id.startsWith('chain:'))) out(`  ${cyan(m.id.padEnd(16))} ${dim(m.description || '')}`);
  const rest = data.filter((x) => !x.id.startsWith('auto') && !x.id.startsWith('chain:'));
  out(bold(`\n${rest.length} models`) + dim(flags.ready ? ' ready right now (best first)' : ' (best first)'));
  const capText = (m) => [m.context_length ? `${Math.round(m.context_length / 1000)}K ctx` : '', m.capabilities?.tools ? 'tools' : '', m.capabilities?.vision ? 'images' : '', m.capabilities?.reasoning ? 'reasoning' : ''].filter(Boolean).join(' · ');
  for (const m of rest) out(`  ${m.ready === false ? dim(m.id.padEnd(44)) : m.id.padEnd(44)} ${dim(`${capText(m)}  ${m.owned_by}`)}${m.ready === false ? yellow('  busy') : ''}`);
  if (!rest.length) out(yellow(flags.ready ? '  None can answer right now: they are rate-limited or cooling down, or no key is set (free-llm doctor)' : '  None yet — add a key: free-llm providers'));
}

async function cmdSetup() {
  const cfg = loadConfig();
  const name = pos.shift();
  const list = name === 'all' ? ['claude', 'codex', 'opencode', 'aider'] : [name];
  if (!name || !list.every((a) => AGENTS[a]?.apply)) {
    out(red('Usage: free-llm setup <claude|codex|opencode|aider|crush|all> [--default] [--remove]'));
    out(dim('For other tools: free-llm connect'));
    process.exit(1);
  }
  for (const a of list) {
    const r = AGENTS[a].apply(cfg, { remove: Boolean(flags.remove), makeDefault: Boolean(flags.default) });
    out(`${green('✓')} ${bold(AGENTS[a].name)}: ${r.note}\n  ${dim(`${r.file} — previous version saved in ${PATHS.backups}`)}`);
  }
  if (!flags.remove && !(await routerRunning(cfg))) out(yellow('\nThe router is not running yet: free-llm start   (or free-llm service install to start it at login)'));
}

async function cmdLaunch() {
  const cfg = loadConfig();
  const name = pos.shift();
  const agent = AGENTS[name];
  if (!agent?.launch) { out(red(`Usage: free-llm launch <${Object.keys(AGENTS).join('|')}> [-- args]`)); process.exit(1); }
  if (!(await routerRunning(cfg))) {
    out(dim('Starting the router in the background…'));
    flags.daemon = true;
    await cmdStart();
  }
  if (agent.needsSetup) agent.apply(cfg, {});
  const l = agent.launch(cfg);
  if (!which(l.cmd)) { out(red(`${agent.name} (${l.cmd}) is not installed or not in PATH.`)); process.exit(1); }
  const child = spawn(l.cmd, [...(l.args || []), ...pos], { stdio: 'inherit', env: { ...process.env, ...l.env }, shell: process.platform === 'win32' });
  child.on('exit', (code) => process.exit(code ?? 0));
}

async function cmdConnect() {
  const cfg = loadConfig();
  const want = pos.shift();
  const list = snippets(cfg).filter((s) => !want || s.id === want || s.name.toLowerCase().includes(want.toLowerCase()));
  if (!list.length) { out(red(`Nothing for "${want}". Try: ${snippets(cfg).map((s) => s.id).join(', ')}`)); return; }
  for (const s of list) out(`\n${bold(s.name)}\n${s.text.split('\n').map((l) => '  ' + l).join('\n')}`);
  out('');
}

async function cmdChat() {
  const cfg = loadConfig();
  await ensureCatalog(cfg);
  st.loadState();
  const model = flags.model || 'auto';
  const history = [];
  const ask = async (q) => {
    history.push({ role: 'user', content: q });
    let text = '';
    let meta = null;
    let thinking = false;
    try {
      for await (const ev of runChat(cfg, { model, messages: history, stream: true }, { stream: true, endpoint: 'cli' })) {
        if (ev.t === 'meta') { meta = ev; continue; }
        if (ev.t === 'reasoning' && !thinking) { thinking = true; process.stdout.write(dim('(thinking…) ')); }
        if (ev.t === 'text') { process.stdout.write(ev.v); text += ev.v; }
      }
      process.stdout.write('\n' + dim(`— ${meta?.provider}/${meta?.model}${meta?.attempts?.length > 1 ? ` after ${meta.attempts.length - 1} switch(es)` : ''}`) + '\n');
      history.push({ role: 'assistant', content: text });
    } catch (e) {
      out(red(e.message));
      history.pop();
    }
    st.saveState();
  };
  if (pos.length) { await ask(pos.join(' ')); return; }
  out(dim(`Chat on free models (${model}). Empty line or Ctrl+C to quit.`));
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  for (;;) {
    const q = (await rl.question(bold('\nyou › '))).trim();
    if (!q) break;
    process.stdout.write(magenta('ai  › '));
    await ask(q);
  }
  rl.close();
}

async function cmdDoctor() {
  const cfg = loadConfig();
  let ok = true;
  const line = (good, label, detail = '') => { if (!good) ok = false; out(`  ${good ? green('✓') : red('✗')} ${label}${detail ? dim('  ' + detail) : ''}`); };
  out(bold('Free-LLM Router doctor'));
  line(major >= 18, `Node.js ${process.versions.node}`, major >= 18 ? '' : 'needs 18+');
  line(fs.existsSync(PATHS.config), 'Config file', PATHS.config);
  const cat = await loadCatalog(cfg).catch(() => null);
  const cs = catalogStatus();
  line(Boolean(cat), 'Model catalog', `${cs.providers} providers · ${cs.models} models · ${cs.source}${cs.last_error ? ' · last error: ' + cs.last_error : ''}`);
  let keys = 0;
  for (const [slug, v] of Object.entries(cfg.providers)) {
    for (const k of v.keys || []) {
      keys++;
      try { providerKeys(cfg, slug); } catch { line(false, `Key ${k.id} for ${slug} cannot be decrypted`, 'master.key changed?'); }
    }
  }
  const guest = Boolean(cat) && [...cat.providers.values()].some((p) => p.usable && p.anonymousKey !== null);
  if (keys > 0) line(true, `${keys} API key${keys === 1 ? '' : 's'} saved`);
  else if (guest) out(`  ${dim('·')} No API key yet: guest mode answers without one, slowly  ${dim('add free keys for speed — free-llm providers')}`);
  else line(false, 'No API key saved', 'the router needs at least one free key — run: free-llm providers');
  const upd = routerUpdate();
  if (upd.available) out(`  ${yellow('↑')} Version ${upd.latest} is out (you have ${VERSION})  ${dim(upd.command)}`);
  if (cat) {
    for (const [slug, v] of Object.entries(cfg.providers)) {
      const p = cat.providers.get(slug);
      if (!p) { line(false, `Provider "${slug}" is no longer in the catalog`, 'it may have closed its free tier — see free-llm.com/changelog'); continue; }
      if (!p.usable) line(false, `${p.name} has no OpenAI-compatible API`, 'the router cannot use it');
      if (p.needs.includes('account_id') && !v.account_id) line(false, `${p.name} needs an account ID`, `free-llm keys add ${slug} --account-id <id>`);
      for (const k of providerKeys(cfg, slug)) {
        const r = await testProviderKey(cfg, p, k.id);
        line(r.ok, `${p.name} key ${k.id}`, r.ok ? fmtMs(r.ms) : r.error);
      }
    }
  }
  const px = proxyFor(cfg, null);
  if (px) {
    try { parseProxy(px); line(true, 'Outgoing proxy', redact(px)); } catch (e) { line(false, 'Outgoing proxy', e.message); }
  }
  if (cat && Object.keys(cfg.chains || {}).length) {
    st.loadState();
    for (const n of Object.keys(cfg.chains)) {
      const d = describeChain(cfg, n);
      const usable = d.entries.filter((e) => e.status === 'ready' || e.status === 'busy').length;
      line(usable > 0, `Chain chain:${n}`, `${usable}/${d.entries.length} models usable${usable < d.entries.length ? ' — see free-llm chain list' : ''}`);
    }
  }
  const up = await routerRunning(cfg);
  line(up, 'Router running', up ? urls(cfg).root : 'start it: free-llm start');
  const tunnel = sshTunnelHint(cfg);
  if (tunnel) out(`  ${dim('·')} Dashboard listens on localhost only (unreachable from another computer over SSH) — run on your computer: ${cyan(tunnel.command)}  ${dim(`then open ${tunnel.url}`)}`);
  for (const [id, a] of Object.entries(AGENTS)) {
    if (!a.file) continue;
    const f = a.file();
    let configured = false;
    try { configured = fs.readFileSync(f, 'utf8').includes(String(cfg.port)) && fs.readFileSync(f, 'utf8').includes(cfg.api_key); } catch { /* not there */ }
    if (which(id === 'claude' ? 'claude' : id)) out(`  ${configured ? green('✓') : dim('·')} ${a.name} ${configured ? 'uses the router' : dim(`not configured — free-llm setup ${id}`)}`);
  }
  out(ok ? green('\nEverything looks good.') : yellow('\nSome things need attention (see ✗ above).'));
}

/** Start the router at login and right now. Returns true when it is in place. */
async function serviceInstall(cfg, { quiet = false } = {}) {
  const node = process.execPath;
  const script = path.join(HERE, 'free-llm.js');
  const say = (m) => { if (!quiet) out(m); };
  if (process.platform === 'linux') {
    const dir = path.join(os.homedir(), '.config', 'systemd', 'user');
    const file = path.join(dir, 'free-llm-router.service');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, `[Unit]\nDescription=Free-LLM Router\nAfter=network-online.target\n\n[Service]\nExecStart="${node}" "${script}" start\nRestart=on-failure\nRestartSec=5\nEnvironment=FREE_LLM_HOME=${PATHS.home}\n\n[Install]\nWantedBy=default.target\n`);
    const io = quiet ? 'ignore' : 'inherit';
    spawnSync('systemctl', ['--user', 'daemon-reload'], { stdio: io });
    const r = spawnSync('systemctl', ['--user', 'enable', '--now', 'free-llm-router'], { stdio: io });
    say(r.status === 0 ? green(`Installed: the router now starts at login → ${urls(cfg).root}`) : yellow(`Unit written to ${file}; enable it with: systemctl --user enable --now free-llm-router`));
    return r.status === 0;
  }
  if (process.platform === 'darwin') {
    const file = path.join(os.homedir(), 'Library', 'LaunchAgents', 'com.free-llm.router.plist');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict>\n<key>Label</key><string>com.free-llm.router</string>\n<key>ProgramArguments</key><array><string>${node}</string><string>${script}</string><string>start</string></array>\n<key>EnvironmentVariables</key><dict><key>FREE_LLM_HOME</key><string>${PATHS.home}</string></dict>\n<key>RunAtLoad</key><true/><key>KeepAlive</key><true/>\n<key>StandardOutPath</key><string>${path.join(PATHS.home, 'router.log')}</string>\n<key>StandardErrorPath</key><string>${path.join(PATHS.home, 'router.log')}</string>\n</dict></plist>\n`);
    spawnSync('launchctl', ['unload', file], { stdio: 'ignore' });
    const r = spawnSync('launchctl', ['load', file], { stdio: quiet ? 'ignore' : 'inherit' });
    say(green(`Installed: the router now starts at login → ${urls(cfg).root}`));
    return r.status === 0;
  }
  if (process.platform === 'win32') {
    const startup = path.join(process.env.APPDATA || '', 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Startup', 'free-llm-router.vbs');
    try {
      fs.mkdirSync(path.dirname(startup), { recursive: true });
      fs.writeFileSync(startup, `CreateObject("Wscript.Shell").Run """${node}"" ""${script}"" start", 0, False\n`);
    } catch (e) {
      say(red(`Could not write ${startup}: ${e.message}`));
      return false;
    }
    say(green('Added to Windows startup. Starting now…'));
    if (!(await routerRunning(cfg))) await startDaemon(cfg, { quiet });
    return routerRunning(cfg);
  }
  say(yellow('Automatic start is not supported on this system; use: free-llm start --daemon'));
  return false;
}

function serviceUninstall() {
  if (process.platform === 'linux') {
    spawnSync('systemctl', ['--user', 'disable', '--now', 'free-llm-router'], { stdio: 'inherit' });
    try { fs.unlinkSync(path.join(os.homedir(), '.config', 'systemd', 'user', 'free-llm-router.service')); } catch { /* ignore */ }
    out(green('Service removed.'));
  } else if (process.platform === 'darwin') {
    const file = path.join(os.homedir(), 'Library', 'LaunchAgents', 'com.free-llm.router.plist');
    spawnSync('launchctl', ['unload', file]);
    try { fs.unlinkSync(file); } catch { /* ignore */ }
    out(green('Service removed.'));
  } else if (process.platform === 'win32') {
    try { fs.unlinkSync(path.join(process.env.APPDATA || '', 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Startup', 'free-llm-router.vbs')); } catch { /* ignore */ }
    out(green('Removed from startup.') + dim('  (a router that is running keeps running: free-llm stop)'));
  } else out(yellow('Nothing to remove on this system.'));
}

async function cmdService() {
  const cfg = loadConfig();
  const sub = pos.shift();
  if (sub !== 'install' && sub !== 'uninstall') {
    out(`Usage: free-llm service install     ${dim('start the router automatically at login, in the background')}
       free-llm service uninstall   ${dim('stop doing that')}`);
    return;
  }
  if (sub === 'uninstall') return serviceUninstall();
  await serviceInstall(cfg);
}

async function cmdUpgrade() {
  const cfg = loadConfig();
  const method = installMethod();
  if (method !== 'installer') {
    out(`This copy of the router was installed another way (${method}). To get the newest version:\n  ${bold(upgradeHint(method))}`);
    return;
  }
  await loadCatalog(cfg).catch(() => null);
  await refreshCatalog(cfg, { manual: true }).catch(() => null);
  const up = routerUpdate();
  if (up.latest && !up.available && !flags.force) {
    out(green(`You already have the newest version (${VERSION}).`) + dim('  Reinstall anyway: free-llm upgrade --force'));
    return;
  }
  const wasRunning = await routerRunning(cfg);
  if (wasRunning) { out(dim('Stopping the running router…')); await cmdStop(); await sleep(800); }
  const r = await upgradeInstall({ log: (m) => out(dim(m)) });
  if (!r.ok) {
    out(red(`Upgrade failed: ${r.error}`));
    out(dim(`Nothing was changed. You can also run the installer again: ${upgradeHint('other')}`));
    if (wasRunning) await startDaemon(cfg);
    process.exit(1);
  }
  out(green(`Free-LLM Router ${r.version} is installed.`) + dim(`  (was ${VERSION}; keys and settings are untouched)`));
  out(dim(`What changed: ${up.notes_url}`));
  if (wasRunning) {
    // Start the new files, not the ones this process has loaded.
    const child = spawnSync(process.execPath, [path.join(HERE, 'free-llm.js'), 'start', '--daemon'], { stdio: 'inherit' });
    if (child.status !== 0) out(yellow('Start it again with: free-llm start'));
  }
}

async function cmdConfig() {
  const cfg = loadConfig();
  out(`${bold('Home')}       ${PATHS.home}`);
  out(`${bold('Config')}     ${PATHS.config}  ${dim('(keys are stored encrypted with ' + PATHS.masterKey + ')')}`);
  out(`${bold('Address')}    ${urls(cfg).root}`);
  out(`${bold('API key')}    ${cfg.api_key}`);
  out(`${bold('Strategy')}   ${cfg.strategy}  ${dim(`(${STRATEGIES.join(' | ')}) — change it in the dashboard`)}`);
  out(`${bold('Catalog')}    ${cfg.catalog.url}  ${dim(`refresh every ${refreshHours(cfg)} h`)}`);
}

/** Call the running router's admin API (null when it is not running). */
async function adminApi(cfg, p, method = 'GET', body) {
  if (!(await routerRunning(cfg))) return null;
  const r = await fetch(`${urls(cfg).root}/admin/api/${p}`, { method, headers: { authorization: `Bearer ${cfg.api_key}`, 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error?.message || `HTTP ${r.status}`);
  return j;
}

const CHAIN_STATUS = { ready: green('ready'), busy: yellow('busy'), retired: red('retired'), 'no key': yellow('no key'), 'not in catalog': red('not in catalog'), 'unknown provider': red('unknown provider'), unavailable: red('unavailable') };

async function cmdChain() {
  const cfg = loadConfig();
  const sub = pos.shift() || 'list';
  if (sub === 'add' || sub === 'set') {
    const name = pos.shift();
    const models = chainDef(pos.join(' ')).models;
    if (!name || !CHAIN_NAME_RE.test(name) || !models.length) {
      out(red('Usage: free-llm chain add <name> <provider/model> [<provider/model> …] [--no-fallback]'));
      out(dim('Example: free-llm chain add mycode groq-cloud/openai/gpt-oss-120b cerebras/qwen-3-coder-480b openrouter/qwen/qwen3-coder:free'));
      process.exit(1);
    }
    const fallback = flags['no-fallback'] ? false : flags.fallback ? true : undefined;
    const live = await adminApi(cfg, 'chains', 'POST', { name, models, fallback });
    if (!live) {
      cfg.chains = { ...(cfg.chains || {}), [name]: fallback === undefined ? models : { models, fallback } };
      saveConfig(cfg);
    }
    out(green(`Chain "${name}" saved: ${models.join(' → ')}${fallback === false ? '' : (fallback ?? cfg.chain_fallback !== false) ? dim(' → then normal routing') : ''}`));
    out(`Use it as the model name: ${cyan(`chain:${name}`)}${PROFILES[`auto:${name}`] ? dim(` (auto:${name} stays the built-in profile)`) : dim(` (or auto:${name})`)}`);
    if (!live) out(dim('The router is not running; the chain is used from its next start.'));
    else if (live) out(dim('The running router uses it right away.'));
    return;
  }
  if (sub === 'rm' || sub === 'remove' || sub === 'delete') {
    const name = pos.shift();
    if (!name) { out(red('Usage: free-llm chain rm <name>')); process.exit(1); }
    if (!cfg.chains?.[name]) { out(red(`No chain named "${name}".`)); process.exit(1); }
    const live = await adminApi(cfg, 'chains', 'DELETE', { name });
    if (!live) { delete cfg.chains[name]; saveConfig(cfg); }
    out(green(`Chain "${name}" removed.`));
    return;
  }
  if (sub !== 'list' && sub !== 'ls') { out(red(`Unknown: chain ${sub}`)); out(dim('free-llm chain add|list|rm')); process.exit(1); }
  await ensureCatalog(cfg);
  st.loadState();
  const list = Object.keys(cfg.chains || {}).map((n) => describeChain(cfg, n));
  if (flags.json) { outJson({ chains: list, chain_fallback: cfg.chain_fallback !== false }); return; }
  if (!list.length) {
    out('No chain yet. A chain is your own order of models, tried one after the other:');
    out(dim('  free-llm chain add mycode groq-cloud/openai/gpt-oss-120b cerebras/qwen-3-coder-480b'));
    out(dim('  then send the model name chain:mycode'));
    return;
  }
  for (const c of list) {
    out(`${bold(cyan(`chain:${c.name}`))}  ${dim(c.fallback ? 'then normal routing' : 'stops at the end of the chain')}`);
    c.entries.forEach((e, i) => out(`  ${dim(String(i + 1).padStart(2) + '.')} ${e.entry.padEnd(52)} ${CHAIN_STATUS[e.status] || e.status}`));
  }
}

const fmtNum = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}K` : String(n));

async function cmdUsage() {
  const cfg = loadConfig();
  const days = Math.min(31, Math.max(1, Number(flags.days) || 7));
  let rep = await adminApi(cfg, `usage?days=${days}`).catch(() => null);
  if (!rep) {
    const cat = await ensureCatalog(cfg);
    st.loadState();
    rep = usageReport(st.dayRecords(days), cat.providers);
  }
  if (flags.json) { outJson(rep); return; }
  out(bold(`Today (${rep.today.day}, UTC)`) + dim(`  — ${Math.round(rep.today.fraction_of_day * 100)}% of the day gone; "pace" = projected use by midnight UTC`));
  if (!rep.today.providers.length) out(dim('  No request yet today.'));
  for (const p of rep.today.providers) {
    const lim = [p.limit_requests ? `${fmtNum(p.requests)}/${fmtNum(p.limit_requests)} req (${p.pct_requests}%)` : `${fmtNum(p.requests)} req`, p.limit_tokens ? `${fmtNum(p.tokens)}/${fmtNum(p.limit_tokens)} tokens (${p.pct_tokens}%)` : `${fmtNum(p.tokens)} tokens`].join(' · ');
    const pace = `pace ${fmtNum(p.projected_requests)} req, ${fmtNum(p.projected_tokens)} tokens`;
    out(`  ${bold(p.name.padEnd(26))} ${lim}  ${p.at_risk ? yellow(pace + ' — may run out today') : dim(pace)}`);
    if (!p.limit_requests && !p.limit_tokens && p.limit_text) out(`  ${''.padEnd(26)} ${dim(`daily limit: ${p.limit_text}`)}`);
  }
  out(bold(`\nLast ${rep.days.length} day(s)`));
  for (const d of rep.days) out(`  ${d.day}  ${String(d.requests).padStart(6)} requests  ${fmtNum(d.tokens_in).padStart(7)} in  ${fmtNum(d.tokens_out).padStart(7)} out${d.trim_saved_bytes ? dim(`  · ${fmtNum(Math.round(d.trim_saved_bytes / 1024))} KB of tool output trimmed`) : ''}`);
  const top = new Map();
  for (const r of rep.rows) { const k = `${r.provider}/${r.model}`; const a = top.get(k) || { requests: 0, tokens: 0 }; a.requests += r.requests; a.tokens += r.tokens_in + r.tokens_out; top.set(k, a); }
  if (top.size) {
    out(bold('\nBy model'));
    for (const [k, a] of [...top.entries()].sort((x, y) => y[1].tokens - x[1].tokens).slice(0, 15)) out(`  ${k.padEnd(52)} ${String(a.requests).padStart(6)} req  ${fmtNum(a.tokens).padStart(7)} tokens`);
  }
  out(dim('\nLimits come from the free-llm.com catalog and are estimates; providers count in their own way.'));
}

async function cmdProxy() {
  const cfg = loadConfig();
  const sub = pos.shift();
  const slug = flags.provider ? String(flags.provider) : null;
  if (sub === 'set') {
    const v = pos.shift();
    try { if (!/^(direct|none|off)$/i.test(String(v)) || !slug) parseProxy(v); } catch (e) { out(red(e.message)); process.exit(1); }
    if (!v) { out(red('Usage: free-llm proxy set <http://host:port | socks5://user:pass@host:port | direct> [--provider slug]')); process.exit(1); }
    if (slug) providerCfg(cfg, slug).proxy = v; else cfg.proxy = v;
    saveConfig(cfg);
    out(green(`Proxy ${slug ? `for ${slug}` : '(all providers)'}: ${redact(v)}`) + dim('  — restart the router to apply: free-llm stop && free-llm start --daemon'));
    return;
  }
  if (sub === 'off' || sub === 'clear' || sub === 'unset') {
    if (slug) { if (cfg.providers[slug]) delete cfg.providers[slug].proxy; } else cfg.proxy = null;
    saveConfig(cfg);
    out(green(`Proxy ${slug ? `for ${slug} ` : ''}removed.`) + dim(' Restart the router to apply.'));
    return;
  }
  out(`${bold('Global')}     ${cfg.proxy ? redact(cfg.proxy) : dim('none')}${process.env.FREE_LLM_PROXY ? dim(`   (FREE_LLM_PROXY=${redact(process.env.FREE_LLM_PROXY)}${cfg.proxy ? ', overridden by the config' : ''})`) : ''}`);
  const own = Object.entries(cfg.providers).filter(([, p]) => p.proxy);
  for (const [s, p] of own) out(`${bold(s.padEnd(10))} ${redact(p.proxy)}`);
  out(dim('\nSet: free-llm proxy set socks5://127.0.0.1:1080   ·   one provider: --provider groq-cloud   ·   bypass for one: free-llm proxy set direct --provider x'));
}

// ---------- dispatch ----------

if (flags.version) { out(VERSION); process.exit(0); }
if (flags.help || cmd === 'help') { help(); process.exit(0); }

try {
  switch (cmd) {
    case undefined:
      if (!configExists() && process.stdin.isTTY && (await onboarding())) break;
      await cmdStart();
      break;
    case 'start': case 'serve': case 'run': await cmdStart(); break;
    case 'init': case 'onboard': await onboarding({ keysOnly: true }); break;
    case 'stop': await cmdStop(); break;
    case 'status': await cmdStatus(); break;
    case 'providers': await cmdProviders(); break;
    case 'keys': case 'key': await cmdKeys(); break;
    case 'models': await cmdModels(); break;
    case 'chain': case 'chains': await cmdChain(); break;
    case 'usage': await cmdUsage(); break;
    case 'proxy': await cmdProxy(); break;
    case 'setup': await cmdSetup(); break;
    case 'launch': await cmdLaunch(); break;
    case 'connect': await cmdConnect(); break;
    case 'chat': case 'ask': await cmdChat(); break;
    case 'doctor': await cmdDoctor(); break;
    case 'update': {
      const cfg = loadConfig();
      await refreshCatalog(cfg, { manual: true });
      const s = catalogStatus();
      out(s.last_error ? red(`Update failed: ${s.last_error}`) : green(`Catalog updated: ${s.providers} providers, ${s.models} models (${s.source}).`));
      break;
    }
    case 'service': await cmdService(); break;
    case 'upgrade': await cmdUpgrade(); break;
    case 'config': await cmdConfig(); break;
    case 'version': out(VERSION); break;
    case 'completion': {
      const sh = pos.shift() || path.basename(process.env.SHELL || '');
      const script = completionScript(sh);
      if (!script) { out(red(`Usage: free-llm completion <${Object.keys(SHELLS).join('|')}>`)); process.exit(1); }
      process.stdout.write(script);
      break;
    }
    case '__complete': // used by the completion scripts, offline and silent
      if (pos[0] === 'providers') out(providerSlugs(PATHS.catalog).join('\n'));
      break;
    default:
      out(red(`Unknown command "${cmd}".`));
      help();
      process.exit(1);
  }
} catch (e) {
  out(red(e.message || String(e)));
  process.exit(1);
}

// Which way the router was installed, whether a newer release exists, and
// `free-llm upgrade`. The "newer release" information comes with the catalog the
// router already downloads: no extra request is made to find out.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { VERSION, compareVersions } from './util.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const TARBALL = 'https://github.com/nejib1/Free-LLM/releases/latest/download/free-llm.tgz';

let cached = null;
/** installer | docker | npx | npm | git | other */
export function installMethod(root = ROOT) {
  if (root === ROOT && cached) return cached;
  let m = 'other';
  try {
    const mark = fs.readFileSync(path.join(root, '.install-method'), 'utf8').trim();
    if (/^[a-z]{2,12}$/.test(mark)) m = mark;
  } catch {
    if (process.env.FREE_LLM_DOCKER || fs.existsSync('/.dockerenv')) m = 'docker';
    else if (/[\\/]_npx[\\/]/.test(root)) m = 'npx';
    else if (/[\\/]node_modules[\\/]/.test(root)) m = 'npm';
    else if (fs.existsSync(path.join(root, '.git'))) m = 'git';
  }
  if (root === ROOT) cached = m;
  return m;
}

/** How to get the newest version, for each way of installing. */
export function upgradeHint(method = installMethod()) {
  switch (method) {
    case 'installer': return 'free-llm upgrade';
    case 'docker': return 'pull or rebuild the image, then restart the container';
    case 'npx': return 'npx github:nejib1/Free-LLM   (npx fetches the newest version when its cache is cleared: npx clear-npx-cache)';
    case 'npm': return 'npm install -g github:nejib1/Free-LLM';
    case 'git': return 'git pull';
    default: return process.platform === 'win32' ? 'irm https://free-llm.com/install.ps1 | iex' : 'curl -fsSL https://free-llm.com/install.sh | sh';
  }
}

/** { current, latest, available, notes_url, command } from what the catalog says. */
export function updateInfo(catalogRouter) {
  const latest = /^\d+\.\d+\.\d+$/.test(String(catalogRouter?.latest || '')) ? catalogRouter.latest : null;
  const method = installMethod();
  return {
    current: VERSION,
    latest,
    available: Boolean(latest) && compareVersions(latest, VERSION) > 0,
    notes_url: typeof catalogRouter?.notes_url === 'string' && /^https:\/\/(github\.com\/nejib1\/Free-LLM|free-llm\.com)\//.test(catalogRouter.notes_url) ? catalogRouter.notes_url : 'https://github.com/nejib1/Free-LLM/blob/main/CHANGELOG.md',
    method,
    command: upgradeHint(method),
  };
}

/**
 * Replace the installed files with the newest release. Only for installs made by
 * install.sh / install.ps1 (the app lives in <home>/app); other installs are
 * upgraded with their own tool. Returns { ok, version?, error? }.
 */
export async function upgradeInstall({ url = process.env.FREE_LLM_TARBALL || TARBALL, root = ROOT, log = () => {} } = {}) {
  if (installMethod(root) !== 'installer') return { ok: false, error: `this copy was not installed by the installer; upgrade it with: ${upgradeHint(installMethod(root))}` };
  const parent = path.dirname(root);
  const tmp = fs.mkdtempSync(path.join(parent, '.upgrade-'));
  const cleanup = () => { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* ignore */ } };
  try {
    log('Downloading the newest release…');
    const tgz = path.join(tmp, 'r.tgz');
    if (/^https?:/.test(url)) {
      const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(120000) });
      if (!r.ok) throw new Error(`download failed (HTTP ${r.status})`);
      fs.writeFileSync(tgz, Buffer.from(await r.arrayBuffer()));
    } else {
      fs.copyFileSync(url.replace(/^file:\/\//, ''), tgz);
    }
    const x = spawnSync('tar', ['-xzf', tgz, '-C', tmp], { encoding: 'utf8' });
    if (x.status !== 0) throw new Error(`could not unpack the download${x.stderr ? `: ${x.stderr.trim().split('\n')[0]}` : x.error ? `: ${x.error.message}` : ''}`);
    const fresh = path.join(tmp, 'package');
    const pkg = JSON.parse(fs.readFileSync(path.join(fresh, 'package.json'), 'utf8'));
    if (pkg.name !== 'free-llm' || !fs.existsSync(path.join(fresh, 'router', 'bin', 'free-llm.js'))) throw new Error('the download is not the router archive');
    fs.writeFileSync(path.join(fresh, '.install-method'), 'installer\n');
    // Swap: app → app.old, new → app. A rename is atomic enough that a crash leaves one of the two.
    const old = `${root}.old-${Date.now()}`;
    log(`Installing ${pkg.version}…`);
    fs.renameSync(root, old);
    try { fs.renameSync(fresh, root); } catch (e) { fs.renameSync(old, root); throw e; }
    try { fs.rmSync(old, { recursive: true, force: true }); } catch { /* a file still open on Windows: removed by the next upgrade */ }
    for (const f of fs.readdirSync(parent)) {
      if (new RegExp(`^${path.basename(root).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.old-\\d+$`).test(f) && path.join(parent, f) !== old) { try { fs.rmSync(path.join(parent, f), { recursive: true, force: true }); } catch { /* ignore */ } }
    }
    return { ok: true, version: pkg.version };
  } catch (e) {
    return { ok: false, error: e.message };
  } finally {
    cleanup();
  }
}

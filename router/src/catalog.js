// Live catalog from free-llm.com: same-day updates, with two fallbacks
// (GitHub mirror, then the snapshot bundled in the package).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PATHS } from './config.js';
import { catalogUserAgent, modelKey } from './util.js';
import { installMethod, updateInfo } from './update.js';
import { fetchVia, proxyFor } from './proxy.js';
import * as st from './state.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SNAPSHOT = path.join(HERE, '..', 'catalog.snapshot.json');
const MIRROR = 'https://raw.githubusercontent.com/nejib1/Free-LLM/main/router/catalog.snapshot.json';

// ---------- quality heuristics (a prior; live measurements take over with use) ----------

// Absolute capability tiers for well-known families (first match wins), set from public
// leaderboards as of January 2027. Models not listed fall back to a size-based estimate.
// Live success/latency data refine this. Matched on the spelling returned by canonical().
const FAMILY_TIERS = [
  [/distill|deepseek-r1.*qwen3-8b/, 58],
  [/claude-(fable|opus|sonnet)|gpt-6(?!.*luna)|grok-[5-9]/, 95],
  [/gemini-(helium|4-(neon|carbon))/, 94],
  [/gemini-4-hydrogen/, 91],
  [/kimi-?k3/, 86],
  [/minimax-?m[4-9]/, 85],
  [/gemini-(2\.5|[3-9][\d.]*)-pro/, 84],
  [/gpt-5(?![\d.]*-(nano|mini))/, 84],
  [/deepseek-?v(4\.[1-9]|[5-9])/, 83],
  [/qwen[4-9][\d.]*-(pro-)?max|muse-wonder/, 83],
  [/glm-?5\.[4-9](?!.*(flash|air))|(?<![a-z])step-[5-9](?!\d)/, 82],
  [/glm-?5(?!.*(flash|air))|mistral-5-(flash|nano)|muse-ember/, 80],
  [/qwen3\.[5-9].*(397b|max|plus)|claude-haiku/, 79],
  [/gemini-3\.[5-9]-flash(?!-lite)/, 78],
  [/(?<![a-z])hy4(?!.*flash)|muse-glimmer-1\.[5-9]/, 77],
  [/minimax-?m3\.[1-9]/, 76],
  [/deepseek-?v4(?!.*flash)|kimi-?k2|muse-spark|ernie-5/, 75],
  [/glm-?5.*(flash|air)|mimo-v?2\.[6-9].*pro/, 74],
  [/qwen4.*35b|gemini-3.*flash(?!-lite)/, 73],
  [/mistral-large-[4-9]|qwen3-coder-480b|qwen3\.[5-9]-coder|gpt-6.*luna/, 72],
  [/solar-mini-4\.[5-9]/, 71],
  [/deepseek-?(v4|flash)|(?<![a-z])hy4.*flash/, 70],
  [/minimax-?m[23]|deepseek-?(v3|r1|r2)|glm-?4\.[5-9](?!.*(flash|air))|inkling-2/, 68],
  [/gpt-oss-120b|qwen3\.[5-9].*(27b|35b|122b|flash)|qwen3.*235b|nemotron.*ultra|(?<![a-z])beam-1|gemini-[\d.]+-flash(?!-lite)|mimo-v?2\.[5-9].*flash|gpt-5.*mini/, 66],
  [/nemotron-3\.5-super/, 65],
  [/gemini-[\d.]+-flash-lite|mistral-(large|medium)|magistral-medium|devstral-2/, 64],
  [/gemma-?4.*(26|31)b|codestral|devstral|k-exaone|step-3/, 62],
  [/command-a|nemotron.*super|qwen-?3.*(80|72)b|glm-?4\.[5-9].*(flash|air)/, 60],
  [/llama-?4-?maverick|llama-?3\.[13]-?(70|405)b|llama-?3\.3|gpt-oss-20b/, 56],
];
const CODING_BONUS = /coder|codestral|devstral|kimi-?k[23]|glm-?(5|4\.[5-9])|deepseek-?v|minimax-?m|qwen[4-9]|mimo|(?<![a-z])step-[5-9]|gpt-oss-120b|gpt-[56]|claude|gemini-([\d.]+-pro|helium|4-)/;
const SMALL_PENALTY = /(^|[^a-z])(nano|lite|tiny|mini|small)([^a-z]|$)|(?<![\d.])[0-3](\.\d)?b(?![a-z])/;

function paramsB(s) {
  // "120b", "70b", "8x22b"; MoE active-param suffixes like "a12b" are ignored
  let best = 0;
  for (const m of s.matchAll(/(?<![a-z\d.])(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?b(?![a-z])/g)) {
    const n = m[2] ? parseFloat(m[1]) * parseFloat(m[2]) : parseFloat(m[1]);
    if (n > best && n < 3000) best = n;
  }
  return best;
}

/**
 * One spelling for the names providers write differently, so a tier needs one pattern:
 * "Qwen 3.8 27B", "qwen3.8:27b" and "qwen-3-8-27b" all give "qwen3.8-27b".
 */
function canonical(s) {
  return String(s || '').toLowerCase()
    .replace(/[\s_:/@]+/g, '-')
    .replace(/(?<=\d)p(?=\d)/g, '.') // qwen3p5
    .replace(/(?<![\d.])(\d)-(\d)(?=-|$)/g, '$1.$2') // kimi-k2-5
    .replace(/qwen-(?=\d)/g, 'qwen');
}

/** 0..100 — rough "how capable is this model" prior. */
export function qualityPrior(id, name) {
  const s = `${canonical(id)} ${canonical(name)}`;
  if (/guard|safeguard|ocr/.test(s)) return 5;
  for (const [re, tier] of FAMILY_TIERS) if (re.test(s)) return tier;
  const p = paramsB(s);
  let q = p ? Math.min(64, 14 + Math.log2(p + 1) * 7) : 40;
  if (SMALL_PENALTY.test(s)) q -= 12;
  return Math.max(1, Math.min(100, Math.round(q)));
}

export function codingPrior(id, name) {
  const s = `${canonical(id)} ${canonical(name)}`;
  return qualityPrior(id, name) + (CODING_BONUS.test(s) ? 10 : 0);
}

// Reasoning models: a keyword in the id/name, or a known always-thinking model
// whose ids carry no keyword (add those to ALWAYS_THINKING, matched on any
// provider prefix and with or without a `:free` / `-free` suffix).
const REASONING = /reason|think|r1\b|-r2\b|qwq|magistral|gpt-oss|deepseek-?v[4-9]|kimi-?k2\.?[5-9]?-?thinking|nemotron.*reasoning/;
const ALWAYS_THINKING = [
  'minimax-m3.1-flash',
  'minimax-m4',
];
export function isReasoning(id, name = '') {
  const base = String(id).toLowerCase().split('/').pop().replace(/[:-]free$/, '');
  return ALWAYS_THINKING.includes(base) || REASONING.test(`${id} ${name}`.toLowerCase());
}

// ---------- loading ----------

let current = null;
let lastFetchAttempt = 0;
let lastError = null;
let inFlight = null;
// Automatic refreshes are at least this far apart, whatever calls them.
const MIN_FETCH_GAP_MS = 60e3;

/**
 * Hours between catalog refreshes, kept between 1 hour and 7 days. Above about
 * 596 hours setInterval overflows and fires every millisecond, and a value that is
 * not a number (e.g. "24h") did the same.
 */
export function refreshHours(cfg) {
  const h = Number(cfg.catalog?.refresh_hours ?? 6);
  return Number.isFinite(h) ? Math.min(168, Math.max(1, h)) : 6;
}

async function fetchJson(url, proxy = null) {
  const r = await fetchVia(proxy, url, { headers: { 'user-agent': catalogUserAgent(installMethod()), accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`HTTP ${r.status} from ${url}`);
  const d = await r.json();
  if (!Array.isArray(d.providers) || !d.providers.length) throw new Error(`No providers in ${url}`);
  return d;
}

function readFileJson(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return null; }
}

/** A catalog entry that says it is no longer free (forward-compatible flags). */
export function flaggedRetired(m) {
  return m.retired === true || m.free === false || /^(retired|deprecated|removed|paid)$/i.test(String(m.status || ''));
}

const boolOrNull = (v) => (v === true || v === false ? v : null);
const posInt = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Math.round(Number(v)) : null);

export function buildIndex(raw, source) {
  const providers = new Map();
  const models = [];
  const retired = [];
  for (const p of raw.providers || []) {
    const base = p.openai_base_url || (p.openai_compatible !== false ? p.base_url : null);
    const prov = {
      slug: p.slug,
      name: p.name,
      type: p.type,
      base: base ? base.replace(/\/+$/, '') : null,
      usable: Boolean(base) && p.openai_compatible !== false && p.type !== 'Local',
      needs: p.needs || [],
      anonymousKey: p.anonymous_key ?? null,
      signup: p.signup_requirement || null,
      category: p.category || null,
      freeTier: p.free_tier || null,
      verified: Boolean(p.verified),
      rateLimit: p.rate_limit || null,
      dailyLimit: p.daily_limit || null,
      credits: p.credits || null,
      website: p.website || null,
      helpUrl: p.key_help_url || p.url || `https://free-llm.com/provider/${p.slug}`,
      models: [],
    };
    for (const m of p.models || []) {
      if (!m.id) continue;
      if (flaggedRetired(m)) { retired.push({ provider: p.slug, id: m.id, name: m.name || m.id }); continue; }
      const model = {
        provider: p.slug,
        id: m.id,
        name: m.name || m.id,
        key: m.key || modelKey(m.name || m.id),
        kind: m.kind || 'chat',
        vision: Boolean(m.vision),
        ctx: m.context_tokens || null,
        // Optional capability fields; null = not stated (the router learns them with use).
        tools: boolOrNull(m.tools ?? m.tool_calling ?? m.function_calling),
        maxOutput: posInt(m.max_output_tokens ?? m.max_output),
        reasoning: isReasoning(m.id, m.name || ''),
        quality: qualityPrior(m.id, m.name || ''),
        coding: codingPrior(m.id, m.name || ''),
      };
      prov.models.push(model);
      models.push(model);
    }
    providers.set(p.slug, prov);
  }
  return {
    source,
    updatedAt: raw.updated_at || null,
    generatedAt: raw.generated_at || null,
    router: raw.router && typeof raw.router === 'object' ? raw.router : null,
    loadedAt: new Date().toISOString(),
    providers,
    models,
    retired,
  };
}

const idsOf = (index) => new Set((index?.models || []).map((m) => `${m.provider}|${m.id}`));

/** Load from disk cache immediately (fast start), then refresh from the network. */
export async function loadCatalog(cfg, { force = false } = {}) {
  if (!current) {
    const cached = readFileJson(PATHS.catalog);
    const snap = readFileJson(SNAPSHOT);
    if (cached) current = buildIndex(cached, 'cache');
    else if (snap) current = buildIndex(snap, 'bundled snapshot');
  }
  const maxAge = refreshHours(cfg) * 3600e3;
  let age = Infinity;
  try { age = Date.now() - fs.statSync(PATHS.catalog).mtimeMs; } catch { /* none yet */ }
  if (force || age > maxAge || !current || current.source === 'bundled snapshot') {
    await refreshCatalog(cfg);
  }
  if (!current) throw new Error(`Could not load the model catalog: ${lastError}`);
  return current;
}

/**
 * Fetch the live catalog. Calls made while a fetch is running share it, and
 * automatic calls within a minute of the last attempt reuse what is loaded;
 * `manual` (free-llm update, the dashboard button) skips only that minute.
 */
export function refreshCatalog(cfg, { manual = false } = {}) {
  if (inFlight) return inFlight;
  if (!manual && Date.now() - lastFetchAttempt < MIN_FETCH_GAP_MS) return Promise.resolve(current);
  inFlight = fetchCatalog(cfg).finally(() => { inFlight = null; });
  return inFlight;
}

async function fetchCatalog(cfg) {
  lastFetchAttempt = Date.now();
  const urls = [cfg.catalog?.url || 'https://free-llm.com/catalog.json', MIRROR];
  for (const url of urls) {
    try {
      const raw = await fetchJson(url, proxyFor(cfg, null));
      fs.writeFileSync(PATHS.catalog, JSON.stringify(raw));
      const prev = current;
      current = buildIndex(raw, url.includes('free-llm.com') ? 'free-llm.com (live)' : url === MIRROR ? 'GitHub mirror' : 'custom catalog');
      // Only the primary catalog decides what is retired: the mirror can lag behind.
      if (url !== MIRROR) {
        const names = {};
        for (const m of prev?.models || []) names[`${m.provider}|${m.id}`] = m.name;
        for (const m of current.retired) names[`${m.provider}|${m.id}`] = m.name;
        st.noteCatalogChange(idsOf(prev), idsOf(current), names, current.retired.map((m) => `${m.provider}|${m.id}`));
      }
      lastError = null;
      return current;
    } catch (e) {
      lastError = e.message;
    }
  }
  return current;
}

export function catalog() {
  return current;
}

export function catalogStatus() {
  return {
    source: current?.source || null,
    updated_at: current?.updatedAt || null,
    loaded_at: current?.loadedAt || null,
    providers: current?.providers.size || 0,
    models: current?.models.length || 0,
    retired: st.retiredList().length,
    last_fetch_attempt: lastFetchAttempt ? new Date(lastFetchAttempt).toISOString() : null,
    last_error: lastError,
  };
}

/** Is a newer router release out? (read from the catalog already loaded) */
export function routerUpdate() {
  return updateInfo(current?.router);
}

/** Background refresh loop. */
export function startCatalogRefresh(cfg, onUpdate) {
  const every = refreshHours(cfg) * 3600e3;
  const t = setInterval(async () => {
    const before = current?.generatedAt;
    await refreshCatalog(cfg);
    if (current?.generatedAt !== before && onUpdate) onUpdate(current);
  }, every);
  t.unref();
  return t;
}

const SIGNUP_PENALTY = { no: 0, registration: 3, phone_verification: 8, credit_card: 30 };

// Our own judgement of which free tiers are worth signing up for first:
// how well known and trusted the provider is, how generous and stable its
// free plan has been, and how good its free models are in practice.
const POPULARITY = {
  'google-ai-studio': 100, 'groq-cloud': 95, openrouter: 95, cerebras: 85, 'mistral-ai': 85,
  'nvidia-nim': 80, 'cloudflare-workers-ai': 75, cohere: 70, 'z-ai': 65, 'kilo-gateway': 55,
  scaleway: 55, 'vercel-ai-gateway': 50, 'ovh-ai': 50, modelscope: 50, 'qwen-alibaba': 50,
  'fireworks-ai': 50, freeinference: 45, 'llm7-io': 45, siliconflow: 45, 'novita-ai': 45,
  hyperbolic: 45, requesty: 45, 'ollama-cloud': 40, 'zhipu-bigmodel': 40,
};

/** "Which free provider should I sign up for first?" */
export function recommendScore(p) {
  const chat = p.models.filter((m) => m.kind === 'chat');
  if (!p.usable || !chat.length) return -1;
  const best = Math.max(...chat.map((m) => m.quality));
  return (POPULARITY[p.slug] ?? 20) * 0.6 + best * 0.3 + Math.min(10, chat.length) - (SIGNUP_PENALTY[p.signup] ?? 5) - (p.category === 'trial_credit' ? 25 : 0);
}

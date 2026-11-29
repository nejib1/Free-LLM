// Tool-output trimming: coding agents (Claude Code, Codex, OpenCode…) paste whole
// build logs, test runs and file dumps back as tool results. Free tiers have small
// context windows and tokens-per-minute limits, so very long outputs are shortened
// before the request leaves the router:
//   • ANSI colour / cursor codes are removed,
//   • runs of identical lines are collapsed,
//   • outputs still above the limit keep their head and tail, with a clear marker.
// Only tool / function results are touched, never what the user typed.

export const TRIM_DEFAULTS = {
  enabled: true,
  max_kb: 24, // outputs longer than this are shortened (older turns)
  head_kb: 8, // kept from the start
  tail_kb: 8, // kept from the end (errors and summaries are usually there)
  recent_factor: 2, // the latest turn's outputs get limits × this
  collapse_repeats: 3, // collapse a line repeated this many times or more (0 = off)
  strip_ansi: true,
};

// CSI sequences (colours, cursor moves), OSC sequences (titles, links), lone ESC codes.
// eslint-disable-next-line no-control-regex
const ANSI_RE = /\u001b\[[0-?]*[ -/]*[@-~]|\u001b\][^\u0007\u001b]*(?:\u0007|\u001b\\)|\u001b[@-Z\\-_]|\u009b[0-?]*[ -/]*[@-~]/g;

export function stripAnsi(s) {
  return String(s).replace(ANSI_RE, '');
}

/** Collapse runs of `min` or more identical consecutive lines. */
export function collapseRepeats(s, min = 3) {
  if (!min || min < 2) return s;
  const lines = String(s).split('\n');
  const out = [];
  for (let i = 0; i < lines.length;) {
    let j = i + 1;
    while (j < lines.length && lines[j] === lines[i]) j++;
    const n = j - i;
    if (n >= min && lines[i].trim() !== '') {
      out.push(lines[i], `[… previous line repeated ${n - 1} more times, collapsed by Free-LLM Router …]`);
    } else {
      for (let k = i; k < j; k++) out.push(lines[k]);
    }
    i = j;
  }
  return out.join('\n');
}

const byteLen = (s) => Buffer.byteLength(s, 'utf8');

/** Keep about headBytes from the start and tailBytes from the end, cut on line boundaries. */
export function headTail(s, maxBytes, headBytes, tailBytes) {
  if (byteLen(s) <= maxBytes) return s;
  const lines = s.split('\n');
  const head = [];
  let hb = 0;
  let i = 0;
  for (; i < lines.length; i++) {
    const l = byteLen(lines[i]) + 1;
    if (hb + l > headBytes && head.length) break;
    if (hb + l > headBytes) { head.push(cutBytes(lines[i], headBytes)); hb = headBytes; i++; break; }
    head.push(lines[i]);
    hb += l;
  }
  const tail = [];
  let tb = 0;
  let j = lines.length - 1;
  for (; j >= i; j--) {
    const l = byteLen(lines[j]) + 1;
    if (tb + l > tailBytes && tail.length) break;
    if (tb + l > tailBytes) { tail.unshift(cutBytesEnd(lines[j], tailBytes)); tb = tailBytes; j--; break; }
    tail.unshift(lines[j]);
    tb += l;
  }
  const dropped = j - i + 1;
  if (dropped <= 0) return s;
  const droppedBytes = byteLen(lines.slice(i, j + 1).join('\n'));
  return [...head, `[… ${dropped} line${dropped === 1 ? '' : 's'} (${fmtKb(droppedBytes)}) trimmed by Free-LLM Router to save context …]`, ...tail].join('\n');
}

/** "10%\r50%\r100%" → "100%": a terminal only shows the last redraw of a line. */
function lastRedraw(line) {
  if (!line.includes('\r')) return line;
  const parts = line.split('\r').filter((x) => x !== '');
  return parts.length ? parts[parts.length - 1] : '';
}

function cutBytes(s, n) {
  return Buffer.from(s, 'utf8').subarray(0, n).toString('utf8').replace(/�+$/, '');
}
function cutBytesEnd(s, n) {
  const b = Buffer.from(s, 'utf8');
  return b.subarray(Math.max(0, b.length - n)).toString('utf8').replace(/^�+/, '');
}
function fmtKb(b) {
  return b >= 1024 ? `${Math.round(b / 1024)} KB` : `${b} bytes`;
}

/** Shorten one tool output. Returns the new text (or the same string when nothing changed). */
export function trimText(text, opts = {}, factor = 1) {
  const o = { ...TRIM_DEFAULTS, ...opts };
  let s = String(text);
  if (o.strip_ansi) s = stripAnsi(s);
  if (s.includes('\r')) s = s.replace(/\r\n/g, '\n').split('\n').map(lastRedraw).join('\n'); // progress bars
  if (o.collapse_repeats) s = collapseRepeats(s, o.collapse_repeats);
  const kb = 1024 * factor;
  return headTail(s, o.max_kb * kb, o.head_kb * kb, o.tail_kb * kb);
}

/**
 * Trim the tool results of an OpenAI-style message list.
 * Returns { messages, saved_bytes, trimmed } — `messages` is a new array; the
 * caller's message objects are not modified.
 */
export function trimToolOutputs(messages, opts = {}) {
  const o = { ...TRIM_DEFAULTS, ...(opts || {}) };
  if (!o.enabled || !Array.isArray(messages)) return { messages, saved_bytes: 0, trimmed: 0 };
  let lastAssistant = -1;
  for (let i = messages.length - 1; i >= 0; i--) if (messages[i]?.role === 'assistant') { lastAssistant = i; break; }
  let saved = 0;
  let trimmed = 0;
  const out = messages.map((m, idx) => {
    if (!m || (m.role !== 'tool' && m.role !== 'function')) return m;
    const factor = idx > lastAssistant ? Math.max(1, o.recent_factor || 1) : 1;
    const fix = (s) => {
      if (typeof s !== 'string' || !s) return s;
      const r = trimText(s, o, factor);
      if (r !== s) { saved += byteLen(s) - byteLen(r); trimmed++; }
      return r;
    };
    if (typeof m.content === 'string') {
      const c = fix(m.content);
      return c === m.content ? m : { ...m, content: c };
    }
    if (Array.isArray(m.content)) {
      let changed = false;
      const parts = m.content.map((p) => {
        if (p && typeof p.text === 'string') {
          const t = fix(p.text);
          if (t !== p.text) { changed = true; return { ...p, text: t }; }
        }
        return p;
      });
      return changed ? { ...m, content: parts } : m;
    }
    return m;
  });
  return { messages: trimmed ? out : messages, saved_bytes: Math.max(0, saved), trimmed };
}

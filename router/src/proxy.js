// Outgoing proxy support with no dependencies: HTTP(S) proxies (CONNECT tunnels for
// https upstreams, absolute-form requests for plain http) and SOCKS5 (no auth or
// user/password, remote DNS). proxyFetch() returns a standard fetch Response, so the
// rest of the router (stream parsing, error classification) does not change.
import net from 'node:net';
import tls from 'node:tls';
import http from 'node:http';
import { Readable } from 'node:stream';

const DIRECT = new Set(['', 'direct', 'none', 'off', 'false', 'no']);

/** Parse and validate a proxy URL. Returns a URL, or null for "no proxy". Throws on a bad value. */
export function parseProxy(value) {
  if (value == null || value === false) return null;
  const s = String(value).trim();
  if (DIRECT.has(s.toLowerCase())) return null;
  let u;
  try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(s) ? s : `http://${s}`); } catch { throw new Error(`Invalid proxy address "${redact(s)}"`); }
  const proto = u.protocol.replace(/:$/, '').toLowerCase();
  if (!['http', 'https', 'socks5', 'socks5h', 'socks'].includes(proto)) throw new Error(`Unsupported proxy type "${proto}" (use http://, https:// or socks5://)`);
  if (!u.hostname) throw new Error(`Invalid proxy address "${redact(s)}"`);
  return u;
}

/** A proxy URL with its password hidden, for logs and the dashboard. */
export function redact(value) {
  if (!value) return value;
  return String(value).replace(/\/\/([^:@/]*):([^@/]*)@/, (_, u) => `//${u}:••••@`);
}

/**
 * Which proxy a provider's requests go through: the provider's own setting, then
 * the global `proxy`, then $FREE_LLM_PROXY. A provider set to "direct" skips the proxy.
 */
export function proxyFor(cfg, slug, env = process.env) {
  const own = slug ? cfg?.providers?.[slug]?.proxy : undefined;
  if (own !== undefined && own !== null && own !== '') return DIRECT.has(String(own).trim().toLowerCase()) ? null : String(own);
  if (cfg?.proxy) return DIRECT.has(String(cfg.proxy).trim().toLowerCase()) ? null : String(cfg.proxy);
  if (env.FREE_LLM_PROXY && !DIRECT.has(String(env.FREE_LLM_PROXY).trim().toLowerCase())) return String(env.FREE_LLM_PROXY);
  return null;
}

const defaultPort = (u) => Number(u.port) || ({ 'https:': 443, 'http:': 80 }[u.protocol] ?? 1080);

function onAbort(signal, fn) {
  if (!signal) return () => {};
  if (signal.aborted) { fn(); return () => {}; }
  signal.addEventListener('abort', fn, { once: true });
  return () => signal.removeEventListener('abort', fn);
}

function abortError(signal) {
  const r = signal?.reason;
  if (r instanceof Error) return r;
  const e = new Error(r ? String(r) : 'This operation was aborted');
  e.name = 'AbortError';
  return e;
}

/** TCP (or TLS, for an https:// proxy) connection to the proxy itself. */
function connectProxy(proxy, { signal, timeoutMs = 30000, tlsOptions = {} } = {}) {
  return new Promise((resolve, reject) => {
    const host = proxy.hostname.replace(/^\[|\]$/g, '');
    const port = defaultPort(proxy);
    const sock = proxy.protocol === 'https:'
      ? tls.connect({ host, port, servername: net.isIP(host) ? undefined : host, ...tlsOptions })
      : net.connect({ host, port });
    const ready = proxy.protocol === 'https:' ? 'secureConnect' : 'connect';
    const timer = setTimeout(() => fail(Object.assign(new Error('proxy connect timeout'), { code: 'ETIMEDOUT' })), timeoutMs);
    const off = onAbort(signal, () => fail(abortError(signal)));
    function fail(e) { clearTimeout(timer); off(); sock.destroy(); reject(e); }
    sock.once('error', (e) => fail(Object.assign(new Error(`proxy ${redact(proxy.href)}: ${e.message}`), { code: e.code })));
    sock.once(ready, () => { clearTimeout(timer); off(); sock.removeAllListeners('error'); resolve(sock); });
  });
}

/** Read from a socket until `done(buffer)` returns a result (not undefined). Leftover bytes are unshifted back. */
function readUntil(sock, done, { signal, timeoutMs = 30000 } = {}) {
  return new Promise((resolve, reject) => {
    let buf = Buffer.alloc(0);
    const timer = setTimeout(() => finish(Object.assign(new Error('proxy handshake timeout'), { code: 'ETIMEDOUT' })), timeoutMs);
    const off = onAbort(signal, () => finish(abortError(signal)));
    function finish(err, val, rest) {
      clearTimeout(timer); off();
      sock.removeListener('data', onData); sock.removeListener('error', onErr); sock.removeListener('end', onEnd);
      if (err) { sock.destroy(); reject(err); return; }
      if (rest?.length) sock.unshift(rest);
      resolve(val);
    }
    function onData(chunk) {
      buf = Buffer.concat([buf, chunk]);
      try {
        const r = done(buf);
        if (r !== undefined) finish(null, r.value, buf.subarray(r.used));
      } catch (e) { finish(e); }
    }
    const onErr = (e) => finish(e);
    const onEnd = () => finish(Object.assign(new Error('proxy closed the connection during the handshake'), { code: 'ECONNRESET' }));
    sock.on('data', onData); sock.once('error', onErr); sock.once('end', onEnd);
  });
}

function basicAuth(proxy) {
  if (!proxy.username) return null;
  return 'Basic ' + Buffer.from(`${decodeURIComponent(proxy.username)}:${decodeURIComponent(proxy.password || '')}`).toString('base64');
}

async function httpConnect(proxy, host, port, opts) {
  const sock = await connectProxy(proxy, opts);
  const target = `${host.includes(':') ? `[${host}]` : host}:${port}`;
  const auth = basicAuth(proxy);
  sock.write(`CONNECT ${target} HTTP/1.1\r\nHost: ${target}\r\n${auth ? `Proxy-Authorization: ${auth}\r\n` : ''}\r\n`);
  const status = await readUntil(sock, (buf) => {
    const end = buf.indexOf('\r\n\r\n');
    if (end < 0) { if (buf.length > 16384) throw new Error('proxy sent an oversized response'); return undefined; }
    const line = buf.subarray(0, buf.indexOf('\r\n')).toString('latin1');
    return { value: Number(line.split(' ')[1]) || 0, used: end + 4 };
  }, opts);
  if (status !== 200) {
    sock.destroy();
    throw Object.assign(new Error(`proxy refused the tunnel to ${target} (HTTP ${status}${status === 407 ? ': proxy authentication required' : ''})`), { code: status === 407 ? 'EPROXYAUTH' : 'EPROXY' });
  }
  return sock;
}

const SOCKS_ERRORS = { 1: 'general failure', 2: 'connection not allowed', 3: 'network unreachable', 4: 'host unreachable', 5: 'connection refused', 6: 'TTL expired', 7: 'command not supported', 8: 'address type not supported' };

async function socks5Connect(proxy, host, port, opts) {
  const sock = await connectProxy(proxy, opts);
  const user = proxy.username ? decodeURIComponent(proxy.username) : null;
  const pass = proxy.password ? decodeURIComponent(proxy.password) : '';
  sock.write(Buffer.from(user ? [5, 2, 0, 2] : [5, 1, 0]));
  const method = await readUntil(sock, (b) => (b.length >= 2 ? { value: b, used: 2 } : undefined), opts);
  if (method[0] !== 5) { sock.destroy(); throw Object.assign(new Error('not a SOCKS5 proxy'), { code: 'EPROXY' }); }
  if (method[1] === 2) {
    if (!user) { sock.destroy(); throw Object.assign(new Error('SOCKS5 proxy wants a user name and password'), { code: 'EPROXYAUTH' }); }
    const u = Buffer.from(user);
    const p = Buffer.from(pass);
    sock.write(Buffer.concat([Buffer.from([1, u.length]), u, Buffer.from([p.length]), p]));
    const ok = await readUntil(sock, (b) => (b.length >= 2 ? { value: b[1], used: 2 } : undefined), opts);
    if (ok !== 0) { sock.destroy(); throw Object.assign(new Error('SOCKS5 proxy rejected the user name or password'), { code: 'EPROXYAUTH' }); }
  } else if (method[1] !== 0) {
    sock.destroy();
    throw Object.assign(new Error('SOCKS5 proxy offers no supported authentication method'), { code: 'EPROXYAUTH' });
  }
  let addr;
  const ipv = net.isIP(host);
  if (ipv === 4) addr = Buffer.from([1, ...host.split('.').map(Number)]);
  else if (ipv === 6) addr = Buffer.concat([Buffer.from([4]), ipv6Bytes(host)]);
  else { const h = Buffer.from(host); addr = Buffer.concat([Buffer.from([3, h.length]), h]); } // remote DNS
  sock.write(Buffer.concat([Buffer.from([5, 1, 0]), addr, Buffer.from([port >> 8, port & 255])]));
  const rep = await readUntil(sock, (b) => {
    if (b.length < 5) return undefined;
    const len = b[3] === 1 ? 4 : b[3] === 4 ? 16 : b[3] === 3 ? 1 + b[4] : -1;
    if (len < 0) throw new Error('bad SOCKS5 reply');
    const total = 4 + len + 2;
    return b.length >= total ? { value: b[1], used: total } : undefined;
  }, opts);
  if (rep !== 0) { sock.destroy(); throw Object.assign(new Error(`SOCKS5 proxy could not reach ${host}:${port} (${SOCKS_ERRORS[rep] || 'error ' + rep})`), { code: 'EPROXY' }); }
  return sock;
}

function ipv6Bytes(ip) {
  const [head, tail = ''] = ip.split('::');
  const h = head ? head.split(':') : [];
  const t = tail ? tail.split(':') : [];
  const parts = ip.includes('::') ? [...h, ...Array(8 - h.length - t.length).fill('0'), ...t] : h;
  const b = Buffer.alloc(16);
  parts.forEach((p, i) => b.writeUInt16BE(parseInt(p || '0', 16), i * 2));
  return b;
}

/** A raw TCP tunnel through the proxy to host:port (TLS, if any, is up to the caller). */
export async function openTunnel(proxyUrl, host, port, opts = {}) {
  const proxy = typeof proxyUrl === 'string' ? parseProxy(proxyUrl) : proxyUrl;
  if (!proxy) throw new Error('no proxy configured');
  return proxy.protocol.startsWith('socks') ? socks5Connect(proxy, host, Number(port), opts) : httpConnect(proxy, host, Number(port), opts);
}

/**
 * fetch() through a proxy. Same arguments as fetch for what the router uses
 * (method, headers, body as string, signal) and returns a real Response.
 * opts.tls: extra TLS options for the upstream (tests pass a custom CA).
 */
export async function proxyFetch(proxyUrl, url, init = {}, opts = {}) {
  const proxy = typeof proxyUrl === 'string' ? parseProxy(proxyUrl) : proxyUrl;
  const u = new URL(url);
  const signal = init.signal;
  if (signal?.aborted) throw abortError(signal);
  const headers = {};
  for (const [k, v] of Object.entries(init.headers || {})) headers[k.toLowerCase()] = v;
  headers.host = u.host;
  headers['accept-encoding'] = 'identity'; // no decompression layer here
  headers.connection = 'close';
  const body = init.body == null ? null : Buffer.from(typeof init.body === 'string' ? init.body : init.body);
  if (body) headers['content-length'] = String(body.length);
  const host = u.hostname.replace(/^\[|\]$/g, '');
  const port = defaultPort(u);
  const hsOpts = { signal, timeoutMs: opts.connectTimeoutMs || 30000, tlsOptions: opts.proxyTls || {} };

  let reqOpts;
  if (u.protocol === 'http:' && !proxy.protocol.startsWith('socks')) {
    // Plain http through an HTTP proxy: absolute-form request (proxies often allow CONNECT to 443 only).
    const sock = await connectProxy(proxy, hsOpts);
    const auth = basicAuth(proxy);
    if (auth) headers['proxy-authorization'] = auth;
    reqOpts = { method: init.method || 'GET', path: u.href, headers, createConnection: () => sock };
  } else {
    const raw = await openTunnel(proxy, host, port, hsOpts);
    let sock = raw;
    if (u.protocol === 'https:') {
      sock = await new Promise((resolve, reject) => {
        const s = tls.connect({ socket: raw, servername: net.isIP(host) ? undefined : host, ALPNProtocols: ['http/1.1'], ...(opts.tls || {}) });
        const off = onAbort(signal, () => { s.destroy(); reject(abortError(signal)); });
        s.once('secureConnect', () => { off(); s.removeAllListeners('error'); resolve(s); });
        s.once('error', (e) => { off(); raw.destroy(); reject(e); });
      });
    }
    reqOpts = { method: init.method || 'GET', path: u.pathname + u.search, headers, createConnection: () => sock };
  }

  return new Promise((resolve, reject) => {
    const req = http.request(reqOpts);
    const off = onAbort(signal, () => { const e = abortError(signal); req.destroy(e); reject(e); });
    req.once('error', (e) => { off(); reject(e); });
    req.once('response', (res) => {
      const h = new Headers();
      for (const [k, v] of Object.entries(res.headers)) {
        if (Array.isArray(v)) for (const x of v) h.append(k, x); else if (v != null) h.set(k, String(v));
      }
      const noBody = [101, 204, 205, 304].includes(res.statusCode) || init.method === 'HEAD';
      if (noBody) res.resume();
      // The body stream ends (or errors) with the response; aborting destroys it.
      res.once('close', off);
      const stream = noBody ? null : Readable.toWeb(res);
      try {
        resolve(new Response(stream, { status: res.statusCode, statusText: res.statusMessage || '', headers: h }));
      } catch (e) { reject(e); }
    });
    if (body) req.write(body);
    req.end();
  });
}

/** fetch, or proxyFetch when a proxy URL is given. */
export function fetchVia(proxyUrl, url, init = {}, opts = {}) {
  return proxyUrl ? proxyFetch(proxyUrl, url, init, opts) : fetch(url, init);
}

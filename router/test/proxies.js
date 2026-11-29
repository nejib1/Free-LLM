// Tiny proxies for tests: an HTTP proxy (CONNECT tunnels + absolute-form requests)
// and a SOCKS5 proxy (no auth or user/password). Each records what it was asked.
import net from 'node:net';
import http from 'node:http';

// Self-signed certificate for "localhost" / 127.0.0.1 (test only, valid until 2126).
export const TEST_KEY = `-----BEGIN PRIVATE KEY-----
MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQggtCyo+uWdS7aHgWw
LcUP3ovsMXaqYZWp2uXNQqJggMGhRANCAAR0ZdkbvfBQ5U5wV9m4CAPmLkgFIuqq
tWBdHW6G+1zpito3Y6qVB1dTWGkVzv+SOLlhDlFbbLtxXNao6DzpUTJI
-----END PRIVATE KEY-----`;
export const TEST_CERT = `-----BEGIN CERTIFICATE-----
MIIBmzCCAUGgAwIBAgIUbQbYaG3fjO3U+xqSPsSzhJVJLkIwCgYIKoZIzj0EAwIw
FDESMBAGA1UEAwwJbG9jYWxob3N0MCAXDTI2MTEyOTE0MDc1MVoYDzIxMjYxMTA1
MTQwNzUxWjAUMRIwEAYDVQQDDAlsb2NhbGhvc3QwWTATBgcqhkjOPQIBBggqhkjO
PQMBBwNCAAR0ZdkbvfBQ5U5wV9m4CAPmLkgFIuqqtWBdHW6G+1zpito3Y6qVB1dT
WGkVzv+SOLlhDlFbbLtxXNao6DzpUTJIo28wbTAdBgNVHQ4EFgQUBjk+BR9T33II
OQ6mb9CJmNIZwVEwHwYDVR0jBBgwFoAUBjk+BR9T33IIOQ6mb9CJmNIZwVEwDwYD
VR0TAQH/BAUwAwEB/zAaBgNVHREEEzARgglsb2NhbGhvc3SHBH8AAAEwCgYIKoZI
zj0EAwIDSAAwRQIgILKot3YMLTMtPOazipAXp5fSYeXQmVzEu51SteHr0ykCIQCb
ua/6+Lgmiv4lzlzEUyId/RORM3VGXUMSSb29WcYmIw==
-----END CERTIFICATE-----`;

export function startHttpProxy({ auth = null } = {}) {
  const seen = [];
  const server = http.createServer((req, res) => {
    // absolute-form: GET http://host:port/path
    seen.push({ kind: 'absolute', url: req.url, auth: req.headers['proxy-authorization'] || null });
    if (auth && req.headers['proxy-authorization'] !== auth) { res.writeHead(407); res.end(); return; }
    const u = new URL(req.url);
    const headers = { ...req.headers };
    delete headers['proxy-authorization'];
    const up = http.request({ host: u.hostname, port: u.port || 80, method: req.method, path: u.pathname + u.search, headers }, (r) => {
      res.writeHead(r.statusCode, r.headers);
      r.pipe(res);
    });
    up.on('error', () => { res.writeHead(502); res.end(); });
    req.pipe(up);
  });
  server.on('connect', (req, sock, head) => {
    seen.push({ kind: 'connect', target: req.url, auth: req.headers['proxy-authorization'] || null });
    if (auth && req.headers['proxy-authorization'] !== auth) { sock.end('HTTP/1.1 407 Proxy Authentication Required\r\n\r\n'); return; }
    const [host, port] = req.url.split(/:(?=\d+$)/);
    const up = net.connect(Number(port), host.replace(/^\[|\]$/g, ''), () => {
      sock.write('HTTP/1.1 200 Connection Established\r\n\r\n');
      if (head?.length) up.write(head);
      up.pipe(sock); sock.pipe(up);
    });
    up.on('error', () => sock.destroy());
    sock.on('error', () => up.destroy());
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port, seen })));
}

export function startSocks5({ user = null, pass = null } = {}) {
  const seen = [];
  const server = net.createServer((sock) => {
    let buf = Buffer.alloc(0);
    let stage = 'greet';
    const onData = (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      if (stage === 'greet') {
        if (buf.length < 2 || buf.length < 2 + buf[1]) return;
        const methods = [...buf.subarray(2, 2 + buf[1])];
        buf = buf.subarray(2 + buf[1]);
        if (user) {
          if (!methods.includes(2)) { sock.end(Buffer.from([5, 0xff])); return; }
          sock.write(Buffer.from([5, 2])); stage = 'auth';
        } else { sock.write(Buffer.from([5, 0])); stage = 'req'; }
      }
      if (stage === 'auth') {
        if (buf.length < 2) return;
        const ul = buf[1];
        if (buf.length < 3 + ul) return;
        const pl = buf[2 + ul];
        if (buf.length < 3 + ul + pl) return;
        const u = buf.subarray(2, 2 + ul).toString();
        const p = buf.subarray(3 + ul, 3 + ul + pl).toString();
        buf = buf.subarray(3 + ul + pl);
        if (u !== user || p !== pass) { sock.end(Buffer.from([1, 1])); seen.push({ kind: 'bad-auth' }); return; }
        sock.write(Buffer.from([1, 0])); stage = 'req';
      }
      if (stage === 'req') {
        if (buf.length < 5) return;
        let host; let off;
        if (buf[3] === 1) { if (buf.length < 10) return; host = [...buf.subarray(4, 8)].join('.'); off = 8; }
        else if (buf[3] === 3) { if (buf.length < 5 + buf[4] + 2) return; host = buf.subarray(5, 5 + buf[4]).toString(); off = 5 + buf[4]; }
        else { sock.end(Buffer.from([5, 8, 0, 1, 0, 0, 0, 0, 0, 0])); return; }
        const port = buf.readUInt16BE(off);
        const rest = buf.subarray(off + 2);
        stage = 'pipe';
        sock.removeListener('data', onData);
        seen.push({ kind: 'connect', host, port, user });
        const up = net.connect(port, host, () => {
          sock.write(Buffer.from([5, 0, 0, 1, 127, 0, 0, 1, 0, 0]));
          if (rest.length) up.write(rest);
          up.pipe(sock); sock.pipe(up);
        });
        up.on('error', () => sock.end(Buffer.from([5, 5, 0, 1, 0, 0, 0, 0, 0, 0])));
        sock.on('error', () => up.destroy());
      }
    };
    sock.on('data', onData);
    sock.on('error', () => {});
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port, seen })));
}

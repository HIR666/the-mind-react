import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer as createHttpServer } from 'node:http';
import { test } from 'node:test';
import { createServer as createViteServer } from 'vite';
import ts from 'typescript';

const source = await readFile(new URL('../dev/apiProxy.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
const { createDevApiProxy } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

test('local transport keeps session cookies and CSRF together for either selected backend', async t => {
  const paths = [];
  const upstream = createHttpServer(async (request, response) => {
    paths.push(request.url);
    response.setHeader('Content-Type', 'application/json');
    // Mimic a live host-only, Secure, HttpOnly Laravel cookie.
    if (request.url === '/api/admin/session') {
      response.setHeader('Set-Cookie', 'the_mind_admin_session=encrypted-session; Path=/; Domain=backend.example; Secure; HttpOnly; SameSite=Lax');
      response.end(JSON.stringify({ user: null, csrfToken: 'session-csrf-token' }));
      return;
    }
    if (request.url === '/api/admin/login') {
      // Same-origin metadata must not bypass the upstream token check.
      assert.equal(request.headers['sec-fetch-site'], undefined);
      const valid = request.headers.cookie === 'the_mind_admin_session=encrypted-session' && request.headers['x-csrf-token'] === 'session-csrf-token';
      response.statusCode = valid ? 200 : 419;
      response.end(JSON.stringify({ authenticated: valid }));
      return;
    }
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    response.end(JSON.stringify({ method: request.method, body: Buffer.concat(chunks).toString() }));
  });
  upstream.listen(0, '127.0.0.1');
  await new Promise(resolve => upstream.once('listening', resolve));
  t.after(() => new Promise(resolve => upstream.close(resolve)));
  const selected = `http://127.0.0.1:${upstream.address().port}/api`;
  const api = createDevApiProxy(selected);
  const vite = await createViteServer({
    configFile: false, logLevel: 'silent', plugins: [api.guard],
    server: { host: '127.0.0.1', port: 0, hmr: false, proxy: api.proxy },
  });
  await vite.listen();
  t.after(() => vite.close());
  const origin = `http://127.0.0.1:${vite.httpServer.address().port}`;
  const session = await fetch(origin + api.baseURL + '/admin/session');
  assert.equal(session.status, 200);
  const cookie = session.headers.get('set-cookie');
  assert.match(cookie, /HttpOnly/i);
  assert.match(cookie, /SameSite=Lax/i);
  assert.ok(cookie.includes(`Path=${api.baseURL}/`));
  assert.doesNotMatch(cookie, /;\s*(?:Domain=|Secure\b)/i);
  const { csrfToken } = await session.json();
  const headers = { Origin: origin, Cookie: cookie.split(';')[0], 'Content-Type': 'application/json', 'Sec-Fetch-Site': 'same-origin' };
  const invalid = await fetch(origin + api.baseURL + '/admin/login', { method: 'POST', headers, body: '{}' });
  assert.equal(invalid.status, 419, 'CSRF protection must remain active');
  const login = await fetch(origin + api.baseURL + '/admin/login', { method: 'POST', headers: { ...headers, 'X-CSRF-TOKEN': csrfToken }, body: '{}' });
  assert.equal(login.status, 200);
  assert.deepEqual(await login.json(), { authenticated: true });
  for (const method of ['PATCH', 'DELETE', 'POST']) {
    const result = await fetch(origin + api.baseURL + '/admin/items/7?keep=1', { method, headers, body: 'unchanged-payload' });
    assert.deepEqual(await result.json(), { method, body: 'unchanged-payload' });
  }
  assert.ok(paths.includes('/api/admin/items/7?keep=1'));
  assert.equal((await fetch(origin + api.baseURL + '/admin/session', { headers: { Origin: 'https://other.example' } })).status, 403);
  assert.equal((await fetch(origin + api.baseURL + '/admin/session', { headers: { Origin: 'null' } })).status, 403);
  assert.equal((await fetch(origin + api.baseURL + '/admin/session', { headers: { 'Sec-Fetch-Site': 'cross-site' } })).status, 403);
});

test('switching selected URLs isolates local cookies and sends production directly to the selected backend', async () => {
  const clientSource = await readFile(new URL('../src/services/axiosClient.ts', import.meta.url), 'utf8');
  const backends = ['http://the-mind-laravel.test/api', 'https://rb.minders-cafe.com/api'];
  const prefixes = backends.map(url => createDevApiProxy(url).baseURL);
  assert.notEqual(prefixes[0], prefixes[1]);
  for (const backend of backends) {
    for (const dev of [true, false]) {
      const input = clientSource.replace(/export const defaultApiBaseUrl = "[^"]+";/, `export const defaultApiBaseUrl = ${JSON.stringify(backend)};`)
        .replace('"axios"', JSON.stringify(import.meta.resolve('axios')));
      const { outputText } = ts.transpileModule(input, { compilerOptions: { module: ts.ModuleKind.ESNext } });
      const constant = `const __MIND_DEV_API_BASE__ = ${dev ? JSON.stringify(createDevApiProxy(backend).baseURL) : 'undefined'};\n`;
      const { axiosClient, defaultApiBaseUrl } = await import(`data:text/javascript;base64,${Buffer.from(constant + outputText).toString('base64')}`);
      assert.equal(defaultApiBaseUrl, backend);
      for (const path of ['/menu', '/boardgames', '/admin/session', '/admin/menu/groups', '/admin/boardgames', '/school-bookings']) {
        axiosClient.defaults.adapter = async config => {
          assert.equal(axiosClient.getUri(config), (dev ? createDevApiProxy(backend).baseURL : backend) + path);
          return { data: { ok: true }, status: 200, statusText: 'OK', headers: {}, config };
        };
        await axiosClient.get(path);
      }
    }
  }
});

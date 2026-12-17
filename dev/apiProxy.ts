import type { Plugin, ProxyOptions } from 'vite';

/** Development transport only. The destination always comes from axiosClient.ts. */
export function createDevApiProxy(apiBaseUrl: string) {
  const backend = new URL(apiBaseUrl);
  if (!['http:', 'https:'].includes(backend.protocol) || backend.username || backend.password || backend.search || backend.hash) {
    throw new Error('Select an HTTP(S) backend URL without credentials, a query, or a fragment in axiosClient.ts.');
  }

  // Different backends get different cookie paths, even if their cookie names match.
  const namespace = encodeURIComponent(backend.href.replace(/\/$/, ''));
  const baseURL = `/__mind_api/${namespace}`;
  const cookiePath = `${baseURL}/`;
  const targetPath = backend.pathname.replace(/\/$/, '');
  const proxy: Record<string, ProxyOptions> = {
    [`${baseURL}/`]: {
      target: backend.origin,
      changeOrigin: true,
      secure: true,
      proxyTimeout: 900000,
      rewrite: path => targetPath + path.slice(baseURL.length),
      cookieDomainRewrite: '',
      cookiePathRewrite: cookiePath,
      configure(server) {
        server.on('proxyReq', proxyReq => {
          // Laravel must validate the CSRF token against the upstream session.
          // A browser's same-origin metadata describes Vite, not the backend.
          proxyReq.removeHeader('sec-fetch-site');
        });
        server.on('proxyRes', response => {
          // Only the local dev response changes. Upstream/live cookies stay secure.
          if (response.headers['set-cookie']) {
            response.headers['set-cookie'] = response.headers['set-cookie'].map(cookie => cookie
              .replace(/;\s*(?:Secure|Partitioned)\b/gi, '')
              .replace(/;\s*SameSite=[^;]*/gi, '') + '; SameSite=Lax');
          }
        });
      },
    },
  };
  const guard: Plugin = {
    name: 'mind-dev-api-origin',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(`${baseURL}/`, (request, response, next) => {
        const origin = request.headers.origin;
        let foreignOrigin = false;
        if (origin) {
          try { foreignOrigin = new URL(origin).host !== request.headers.host; }
          catch { foreignOrigin = true; }
        }
        if (request.headers['sec-fetch-site'] === 'cross-site' || foreignOrigin) {
          response.statusCode = 403;
          response.end('Cross-origin access to the development API proxy is not allowed.');
          return;
        }
        next();
      });
    },
  };
  return { baseURL, proxy, guard };
}

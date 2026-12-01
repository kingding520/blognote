const { createServer } = require('node:http');
const { readFile, stat } = require('node:fs/promises');
const { extname, join, relative, resolve, sep } = require('node:path');

const PORT = 4321;
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
};

function startServer(root = resolve(__dirname, '..', 'dist-desktop')) {
  const siteRoot = resolve(root);
  const server = createServer(async (request, response) => {
    if (request.headers.host !== `localhost:${PORT}`) { response.writeHead(403).end(); return; }
    if (request.url === '/__blog_desktop_health') {
      response.writeHead(200, { 'Content-Type': 'text/plain' }).end('blog-desktop');
      return;
    }
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405).end();
      return;
    }
    try {
      const pathname = decodeURIComponent(new URL(request.url, `http://localhost:${PORT}`).pathname);
      if (pathname.includes('\\') || pathname.includes('\0') || pathname.includes(':')) { response.writeHead(403).end(); return; }
      const file = resolve(siteRoot, `.${pathname}`);
      const withinRoot = relative(siteRoot, file);
      if (withinRoot.startsWith('..') || withinRoot.startsWith(sep)) {
        response.writeHead(403).end();
        return;
      }
      const target = (await stat(file)).isDirectory() ? join(file, 'index.html') : file;
      const data = await readFile(target);
      response.writeHead(200, { 'Content-Type': MIME[extname(target).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      response.end(request.method === 'HEAD' ? undefined : data);
    } catch {
      response.writeHead(404).end('Not found');
    }
  });
  return new Promise((done, fail) => {
    server.once('error', fail);
    server.listen(PORT, 'localhost', () => { server.off('error', fail); done(server); });
  });
}

if (require.main === module) startServer().catch((error) => { console.error(error); process.exitCode = 1; });
module.exports = { PORT, startServer };

// Run with desktop/node_modules/electron/dist/electron.exe scripts/measure-article.cjs
const { app, BrowserWindow, session } = require('electron');
const { createServer } = require('node:http');
const { readFile } = require('node:fs/promises');
const { resolve, extname } = require('node:path');
const { performance } = require('node:perf_hooks');
let server;
app.whenReady().then(async () => {
  let imageRequests = 0;
  session.defaultSession.webRequest.onBeforeRequest({ urls: ['https://*/*'] }, (_request, callback) => { imageRequests++; callback({ cancel: true }); });
  server = createServer(async (req, res) => {
    try {
      let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      if (path.endsWith('/')) path += 'index.html';
      const data = await readFile(resolve('dist', '.' + path));
      const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.ttf': 'font/ttf', '.woff2': 'font/woff2' };
      res.writeHead(200, { 'Content-Type': mime[extname(path)] || 'application/octet-stream' }).end(data);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const window = new BrowserWindow({ show: false, width: 1280, height: 820, webPreferences: { sandbox: true, backgroundThrottling: false } });
  const started = performance.now();
  await window.loadURL(`http://127.0.0.1:${server.address().port}/posts/数据结构与算法/408王道/数据结构/`);
  const loadedMs = Math.round(performance.now() - started);
  const result = await window.webContents.executeJavaScript(`({
    nodes: document.querySelectorAll('*').length,
    images: document.images.length,
    lazyImages: document.querySelectorAll('img[loading="lazy"]').length,
    codeButtons: document.querySelectorAll('.code-copy').length,
    sections: document.querySelectorAll('.article-section').length,
    headings: document.querySelectorAll('.prose h1, .prose h2, .prose h3').length,
    errors: document.querySelectorAll('.katex-error').length,
    paragraphs: document.querySelectorAll('.prose p').length
  })`);
  console.log(JSON.stringify({ ...result, loadedMs, imageRequests }));
  const anchor = await window.webContents.executeJavaScript(`(async () => {
    const heading = [...document.querySelectorAll('.prose h1, .prose h2, .prose h3')].at(-1);
    document.documentElement.style.scrollBehavior = 'auto';
    location.hash = encodeURIComponent(heading.id);
    await new Promise(resolve => setTimeout(resolve, 100));
    heading.scrollIntoView({ behavior: 'instant' });
    await new Promise(resolve => requestAnimationFrame(resolve));
    return { anchorFound: heading.getBoundingClientRect().bottom > 0 && heading.getBoundingClientRect().top < innerHeight, lastHeading: heading.textContent, top: heading.getBoundingClientRect().top, height: innerHeight };
  })()`);
  console.log(JSON.stringify(anchor));
  if (!anchor.anchorFound) throw new Error('Long article anchor navigation failed');
  await window.loadURL(`http://127.0.0.1:${server.address().port}/posts/数据结构与算法/图/图/`);
  const diagrams = await window.webContents.executeJavaScript(`(async () => {
    const diagram = document.querySelector('.mermaid-diagram');
    if (!diagram) throw new Error('Mermaid container missing');
    document.documentElement.dataset.theme = 'dark';
    diagram.scrollIntoView();
    for (let attempt = 0; attempt < 100 && !diagram.querySelector('svg'); attempt++) await new Promise(resolve => setTimeout(resolve, 100));
    const dark = diagram.innerHTML;
    if (!diagram.querySelector('svg')) throw new Error('Visible Mermaid did not render');
    document.documentElement.dataset.theme = 'light';
    for (let attempt = 0; attempt < 100 && diagram.innerHTML === dark; attempt++) await new Promise(resolve => setTimeout(resolve, 100));
    return { mermaidRendered: !!diagram.querySelector('svg'), themeUpdated: dark !== diagram.innerHTML, mermaidCopyButtons: document.querySelectorAll('.code-block pre[data-language="mermaid"]').length };
  })()`);
  console.log(JSON.stringify(diagrams));
  if (!diagrams.mermaidRendered || !diagrams.themeUpdated || diagrams.mermaidCopyButtons) throw new Error('Mermaid regression');
  server.close();
  app.exit(0);
}).catch(error => { console.error(error); server?.close(); app.exit(1); });
setTimeout(() => { console.error('Article test timed out'); app.exit(1); }, 60000).unref();

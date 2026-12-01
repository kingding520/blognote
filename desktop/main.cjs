const { app, BrowserWindow, dialog, Menu, shell } = require('electron');
const { join } = require('node:path');
const { PORT, startServer } = require('./server.cjs');
const origin = `http://localhost:${PORT}`;
let server;
const smokeTest = process.argv.includes('--smoke-test');
let mainWindow;

const localURL = (url) => { try { return new URL(url).origin === origin; } catch { return false; } };

function createWindow() {
  const window = mainWindow = new BrowserWindow({
    title: '博客', width: 1280, height: 820, minWidth: 800, minHeight: 600,
    backgroundColor: '#141316', show: false,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  window.once('ready-to-show', () => { if (!smokeTest) window.show(); });
  window.webContents.on('did-fail-load', (_event, code, description, url, mainFrame) => {
    if (mainFrame && code !== -3) {
      if (smokeTest) { console.error(description); app.exit(1); }
      else dialog.showErrorBox('页面加载失败', `${description}\n${url}`);
    }
  });
  window.loadURL(origin).then(async () => {
    if (!smokeTest) return;
    const result = await window.webContents.executeJavaScript(`(async () => {
      const response = await fetch('/search/');
      return { title: document.title, main: !!document.querySelector('#main'), search: response.status };
    })()`);
    console.log(JSON.stringify(result));
    app.exit(result.main && result.search === 200 ? 0 : 1);
  }).catch((error) => { console.error(error); app.exit(1); });
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (localURL(url) || /^https:\/\/accounts\.google\.com\//.test(url)) return { action: 'allow', overrideBrowserWindowOptions: { webPreferences: { sandbox: true, nodeIntegration: false, contextIsolation: true } } };
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  window.webContents.on('will-navigate', (event, url) => {
    if (localURL(url)) return;
    event.preventDefault();
    if (url.startsWith('https://')) shell.openExternal(url);
  });
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (mainWindow?.isMinimized()) mainWindow.restore(); mainWindow?.focus(); });
  app.whenReady().then(async () => {
    try {
      app.setAppUserModelId('io.github.kingding520.blognote');
      server = await startServer(app.isPackaged ? join(process.resourcesPath, 'site') : join(__dirname, '..', 'dist-desktop'));
      Menu.setApplicationMenu(Menu.buildFromTemplate([
        { label: '博客', submenu: [{ label: '首页', click: () => mainWindow?.loadURL(origin) }, { type: 'separator' }, { role: 'quit', label: '退出' }] },
        { label: '编辑', submenu: [{ role: 'copy', label: '复制' }, { role: 'paste', label: '粘贴' }, { role: 'selectAll', label: '全选' }] },
        { label: '查看', submenu: [{ role: 'reload', label: '刷新' }, { role: 'resetZoom', label: '实际大小' }, { role: 'zoomIn', label: '放大' }, { role: 'zoomOut', label: '缩小' }, { role: 'togglefullscreen', label: '全屏' }] },
      ]));
      createWindow();
      app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
    } catch (error) {
      if (!smokeTest) dialog.showErrorBox('博客启动失败', `请确认应用文件完整，且 4321 端口未被占用。\n\n${error.message}`);
      else console.error(error);
      app.exit(1);
    }
  });
  app.on('before-quit', () => { server?.close(); server?.closeAllConnections(); });
  app.on('window-all-closed', () => app.quit());
}

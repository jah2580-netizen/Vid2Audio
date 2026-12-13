const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname;
const MIME = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.wasm':'application/wasm', '.png':'image/png', '.svg':'image/svg+xml', '.ico':'image/x-icon', '.woff':'font/woff', '.woff2':'font/woff2', '.mp3':'audio/mpeg', '.wav':'audio/wav', '.flac':'audio/flac' };
let server = null;
function startServer(){
  return new Promise(res => {
    server = http.createServer((req, res2) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/') p = '/index.html';
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res2.writeHead(404); res2.end(); return; }
      res2.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(res2);
    });
    server.listen(0, '127.0.0.1', () => res(server.address().port));
  });
}
async function createWindow(){
  const port = await startServer();
  const win = new BrowserWindow({
    width: 1100, height: 760, minWidth: 720, minHeight: 520, backgroundColor: '#000000',
    webPreferences: { preload: path.join(ROOT, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  await win.loadURL('http://127.0.0.1:' + port + '/index.html');
  win.on('closed', () => { if (server) server.close(); });
}
ipcMain.handle('save-file', async (e, name, bytes) => {
  const win = BrowserWindow.fromWebContents(e.sender);
  const r = await dialog.showSaveDialog(win, { defaultPath: name });
  if (r.canceled || !r.filePath) return false;
  fs.writeFileSync(r.filePath, Buffer.from(bytes));
  return true;
});
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });

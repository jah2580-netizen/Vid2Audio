const { app, BrowserWindow, dialog, ipcMain, shell, Menu } = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');

const ROOT = __dirname;

/* ---------- embedded static server with the headers ffmpeg.wasm requires ---------- */
const MIME = {
    '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
    '.wasm': 'application/wasm', '.css': 'text/css', '.json': 'application/json',
    '.map': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon', '.woff2': 'font/woff2'
};

function startServer() {
    return new Promise((resolve, reject) => {
        const server = http.createServer((req, res) => {
            let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
            if (urlPath === '/') urlPath = '/renderer/index.html';

            // prevent path traversal
            const filePath = path.join(ROOT, path.normalize(urlPath).replace(/^(\.\.[/\\])+/, ''));
            if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }

            fs.readFile(filePath, (err, data) => {
                if (err) { console.log('404 =>', urlPath); res.writeHead(404); return res.end('Not found'); }
                const ext = path.extname(filePath).toLowerCase();
                res.writeHead(200, {
                    'Content-Type': MIME[ext] || 'application/octet-stream',
                    'Cross-Origin-Opener-Policy': 'same-origin',
                    'Cross-Origin-Embedder-Policy': 'require-corp',
                    'Cache-Control': 'no-cache'
                });
                res.end(data);
            });
        });
        server.on('error', reject);
        server.listen(0, '127.0.0.1', () => resolve(server));
    });
}

/* ---------- window ---------- */
let server = null, mainWin = null;

function createWindow() {
    const win = new BrowserWindow({
        width: 1000,
        height: 720,
        backgroundColor: '#0b1020',
        title: 'Vid2Audio',
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    const port = server.address().port;
    win.loadURL(`http://127.0.0.1:${port}/renderer/index.html`);
    // win.webContents.openDevTools();   // uncomment while debugging

    win.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: 'deny' };
    });
    win.on('closed', () => { mainWin = null; });
    return win;
}

/* ---------- save-file IPC: uses EXACTLY the name the renderer sent ---------- */
ipcMain.handle('save-file', async (e, name, data) => {
    try {
        const { filePath, canceled } = await dialog.showSaveDialog({
            title: 'Save audio file',
            defaultPath: path.join(app.getPath('downloads'), String(name)),
            filters: [{ name: 'Audio', extensions: ['mp3', 'wav', 'flac'] }]
        });
        if (canceled || !filePath) return false;

        // data arrives as Uint8Array / ArrayBuffer through the bridge
        await fs.promises.writeFile(filePath, Buffer.from(data));
        shell.showItemInFolder(filePath);   // opens the folder with the file highlighted
        return filePath;
    } catch (err) {
        console.error('save-file failed:', err);
        return false;
    }
});

/* ---------- single instance: the app can never open twice ---------- */
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
    app.quit();
} else {
    app.on('second-instance', () => {
        if (mainWin) {
            if (mainWin.isMinimized()) mainWin.restore();
            mainWin.focus();
        }
    });

    app.on('ready', async () => {
        Menu.setApplicationMenu(null);          // clean, menu-less look
        server = await startServer();
        mainWin = createWindow();
    });
}

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0 && server) mainWin = createWindow();
});

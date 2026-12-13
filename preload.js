const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
    saveFile: (name, bytes) => ipcRenderer.invoke('save-file', name, new Uint8Array(bytes))
});

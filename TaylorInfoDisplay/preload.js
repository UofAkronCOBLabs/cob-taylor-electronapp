const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  buttonClick: (button) => ipcRenderer.send('button-click', button),
  handleDisableBackButton: (callback) => ipcRenderer.on('disable-back-button', callback)
})
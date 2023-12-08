const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  buttonClick: (button) => ipcRenderer.send('button-click', button),
  animationReady: () => ipcRenderer.send('browser-animation-ready'),
  handleDisableBackButton: (callback) => ipcRenderer.on('disable-back-button', callback),
  handleFinishLoading: (callback) => ipcRenderer.on('finish-loading', callback)
})
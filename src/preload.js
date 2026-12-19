const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('bugStudio', {
  getInfo: () => ipcRenderer.invoke('app:get-info'),
  focusWindow: () => ipcRenderer.invoke('app:focus'),
  saveReport: (payload) => ipcRenderer.invoke('report:save', payload),
  openReport: () => ipcRenderer.invoke('report:open'),
  exportReport: (payload) => ipcRenderer.invoke('report:export', payload),
  driveStatus: () => ipcRenderer.invoke('drive:status'),
  driveConfigure: (config) => ipcRenderer.invoke('drive:configure', config),
  driveConnect: () => ipcRenderer.invoke('drive:connect'),
  driveDisconnect: () => ipcRenderer.invoke('drive:disconnect'),
  driveListFolders: () => ipcRenderer.invoke('drive:list-folders'),
  driveUpload: (payload) => ipcRenderer.invoke('drive:upload', payload),
  checkUpdate: (repo) => ipcRenderer.invoke('update:check', repo),
  installUpdate: (payload) => ipcRenderer.invoke('update:install', payload),
  openExternal: (url) => ipcRenderer.invoke('shell:open-external', url),
  onUpdateProgress: (callback) => ipcRenderer.on('update:progress', (_event, data) => callback(data))
});

const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("relay", {
  call: (action, payload) => ipcRenderer.invoke("relay", action, payload),
  updateReady: (f) => ipcRenderer.on("update-ready", (_, tag) => f(tag)),
  settings: (f) => ipcRenderer.on("settings", () => f()),
  listen: (f) => ipcRenderer.on("changed", () => f()),
});

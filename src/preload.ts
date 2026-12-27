// oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,

  getPlatform: () => {
    return ipcRenderer.invoke("get-platform");
  },

  getAppVersion: () => {
    return ipcRenderer.invoke("get-app-version");
  },

  readTextFile: () => {
    return ipcRenderer.invoke("read-text-file");
  },

  writeTextFile: (content: string) => {
    return ipcRenderer.invoke("write-text-file", content);
  },

  selectFolder: () => {
    return ipcRenderer.invoke("select-folder");
  },

  getNodeVersion: () => {
    return ipcRenderer.invoke("get-node-version");
  },

  showNotification: (title: string, body: string) => {
    return ipcRenderer.invoke("show-notification", title, body);
  },
});

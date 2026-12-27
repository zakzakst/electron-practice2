import { ipcMain } from "electron";
import { selectFolder } from "./select-folder";
import { getNodeVersion } from "./get-node-version";
import { showNotification } from "./show-notification";

export const ipcMainInit = () => {
  ipcMain.handle("select-folder", selectFolder);
  ipcMain.handle("get-node-version", getNodeVersion);
  ipcMain.handle("show-notification", showNotification);
};

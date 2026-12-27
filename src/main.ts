import {
  app,
  BrowserWindow,
  ipcMain,
  dialog,
  Tray,
  Menu,
  globalShortcut,
} from "electron";
import path from "node:path";
import fs from "node:fs/promises";
import started from "electron-squirrel-startup";
import { ipcMainInit } from "./main/ipcs";
import { createApplicationMenu } from "./main/createApplicationMenu";

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

let tray: Tray | null = null;
let isQuitting = false;

const createWindow = (): BrowserWindow => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
    // center: true,
    resizable: true,
    minWidth: 500,
    minHeight: 300,
    alwaysOnTop: false,
    show: false,
    icon: path.join(app.getAppPath(), "public", "favicon.ico"),
  });

  // サイズ取得
  const size = mainWindow.getSize();
  console.log(size);

  // 位置変更
  mainWindow.setPosition(100, 100);

  // 位置取得
  const position = mainWindow.getPosition();
  console.log(position);

  // // 画面中央に移動
  // mainWindow.center();

  // // 非表示
  // mainWindow.hide();

  // // 表示
  // mainWindow.show();

  // // フォーカス
  // mainWindow.focus();

  // // 表示状態
  // console.log(mainWindow.isVisible());

  // // 最前面に表示
  // mainWindow.setAlwaysOnTop(true);

  // // 最前面表示を解除
  // mainWindow.setAlwaysOnTop(false);

  // // 現在の状態を確認
  // console.log(mainWindow.isAlwaysOnTop());

  mainWindow.on("resize", () => {
    console.log("ウィンドウのサイズが変更されました");
  });

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  mainWindow.on("close", (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  // Open the DevTools.
  // mainWindow.webContents.openDevTools();
  return mainWindow;
};

const createTray = (mainWindow: BrowserWindow) => {
  tray = new Tray(path.join(app.getAppPath(), "public", "tray.png"));
  tray.setToolTip("Electron Learning");

  const contextMenu = Menu.buildFromTemplate([
    {
      label: "アプリを表示",
      click: () => {
        mainWindow?.show();
      },
    },
    {
      label: "アプリを終了",
      click: () => {
        isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setContextMenu(contextMenu);
};

const registerShortcuts = (mainWindow: BrowserWindow) => {
  const registered = globalShortcut.register(
    "CommandOrControl+Shift+Space",
    () => {
      if (!mainWindow) {
        createWindow();
      }

      mainWindow?.show();
      mainWindow?.focus();
    },
  );

  if (!registered) {
    console.error("ショートカットの登録に失敗しました");
  }
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  const mainWindow = createWindow();
  createTray(mainWindow);
  registerShortcuts(mainWindow);
  createApplicationMenu(mainWindow);

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.

ipcMain.handle("get-platform", () => {
  return process.platform;
});

ipcMain.handle("get-app-version", () => {
  return app.getVersion();
});

ipcMain.handle("read-text-file", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile"],
    filters: [
      {
        name: "Text Files",
        extensions: ["txt", "md"],
      },
    ],
  });

  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }

  const filePath = result.filePaths[0];
  const content = await fs.readFile(filePath, "utf-8");
  return content;
});

ipcMain.handle("write-text-file", async (_event, content: string) => {
  const result = await dialog.showSaveDialog({
    defaultPath: "memo.txt",
    filters: [
      {
        name: "Text Files",
        extensions: ["txt"],
      },
    ],
  });

  if (result.canceled || !result.filePath) {
    return false;
  }

  await fs.writeFile(result.filePath, content, "utf-8");
  return true;
});

ipcMainInit();

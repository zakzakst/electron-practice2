import { Notification } from "electron";

export const showNotification = (
  _event: Electron.IpcMainInvokeEvent,
  title: string,
  body: string,
) => {
  if (!Notification.isSupported()) {
    return false;
  }

  const notification = new Notification({
    title,
    body,
  });

  notification.show();
  return true;
};

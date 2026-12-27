export {};

declare global {
  interface Window {
    desktop: {
      platform: string;
      getPlatform: () => Promise<string>;
      getAppVersion: () => Promise<string>;
      readTextFile: () => Promise<string | null>;
      writeTextFile: (content: string) => Promise<boolean>;
      selectFolder: () => Promise<string | null>;
      getNodeVersion: () => Promise<string>;
      showNotification: (title: string, body: string) => Promise<boolean>;
    };
  }
}

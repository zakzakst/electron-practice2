export {};

declare global {
  interface Window {
    desktop: {
      platform: string;
      getPlatform: () => Promise<string>;
      getAppVersion: () => Promise<string>;
    };
  }
}

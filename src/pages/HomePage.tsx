import { Link } from "react-router";
import { useState } from "react";

export const HomePage = () => {
  const [platform, setPlatform] = useState("");
  const [appVersion, setAppVersion] = useState("");
  const [fileContent, setFileContent] = useState("");

  const handleGetPlatform = async () => {
    const result = await window.desktop.getPlatform();
    setPlatform(result);
  };

  const handleGetAppVersion = async () => {
    const result = await window.desktop.getAppVersion();
    setAppVersion(result);
  };

  const handleReadFile = async () => {
    const result = await window.desktop.readTextFile();
    if (result === null) {
      return;
    }
    setFileContent(result);
  };

  return (
    <>
      <h1 className="text-3xl font-bold underline">Hello Electron!</h1>

      <p>Electron + React + TypeScript</p>

      <p>OS Platform: {window.desktop.platform}</p>

      <button
        onClick={() => {
          alert("Hello Electron!");
        }}
      >
        Click Me
      </button>

      <div>
        <Link to="/about">About</Link>
        <Link to="/users">Users</Link>
        <Link to="/other">Other</Link>
      </div>

      <div className="mt-4">
        <button onClick={handleGetPlatform}>OS情報を取得する</button>
        {platform && <p>Platform: {platform}</p>}
      </div>

      <div className="mt-4">
        <button onClick={handleGetAppVersion}>
          アプリのバージョンを取得する
        </button>
        {appVersion && <p>アプリのバージョン: {appVersion}</p>}
      </div>

      <div className="mt-4">
        <button onClick={handleReadFile}>テキストファイルを読み込む</button>
        {fileContent && <pre>{fileContent}</pre>}
      </div>
    </>
  );
};

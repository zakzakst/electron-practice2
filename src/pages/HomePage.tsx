import { Link } from "react-router";
import { useState } from "react";

export const HomePage = () => {
  const [platform, setPlatform] = useState("");
  const [appVersion, setAppVersion] = useState("");
  const [fileContent, setFileContent] = useState("");
  const [memo, setMemo] = useState("");
  const [folderPath, setFolderPath] = useState("");
  const [nodeVersion, setNodeVersion] = useState("");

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

  const handleWriteFile = async () => {
    const saved = await window.desktop.writeTextFile(memo);
    if (saved) {
      alert("ファイルを保存しました！");
    }
  };

  const handleSelectFolder = async () => {
    const result = await window.desktop.selectFolder();
    if (result === null) {
      return;
    }
    setFolderPath(result);
  };

  const handleGetNodeVersion = async () => {
    const result = await window.desktop.getNodeVersion();
    setNodeVersion(result);
  };

  const handleShowNotification = async () => {
    const result = await window.desktop.showNotification(
      "Electron Learning",
      "通知のテストです！",
    );
    if (!result) {
      alert("通知を利用できませんでした");
    }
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

      <div className="mt-4">
        <textarea
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
        />
        <button onClick={handleWriteFile}>テキストファイルを保存する</button>
      </div>

      <div className="mt-4">
        <button onClick={handleSelectFolder}>フォルダを選択する</button>
        {folderPath && <p>フォルダのパス: {folderPath}</p>}
      </div>

      <div className="mt-4">
        <button onClick={handleGetNodeVersion}>
          Node.jsのバージョンを取得する
        </button>
        {nodeVersion && <p>Node.jsのバージョン: {nodeVersion}</p>}
      </div>

      <div className="mt-4">
        <button onClick={handleShowNotification}>OS通知を表示する</button>
      </div>
    </>
  );
};

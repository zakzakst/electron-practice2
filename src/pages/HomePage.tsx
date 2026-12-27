import { Link } from "react-router";

export const HomePage = () => {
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
    </>
  );
};

import { Outlet } from "react-router";

export const DefaultLayout = () => {
  return (
    <div>
      <header>Header</header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>Footer</p>
        <img src="/footer/bg.jpg" alt="" />
      </footer>
    </div>
  );
};

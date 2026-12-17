import { Link, Outlet } from "react-router";
import ThemeToggle from "./ThemeToggle";

// спільна шапка для всіх сторінок, а сама сторінка показується в Outlet
function Layout() {
  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>
            <Link to="/" className="brand">
              🚀 Space Launch Dashboard
            </Link>
          </h1>
          <p>Лабораторна робота №4 - КОП, Варіант 5</p>
        </div>
        <ThemeToggle />
      </header>

      <Outlet />
    </div>
  );
}

export default Layout;

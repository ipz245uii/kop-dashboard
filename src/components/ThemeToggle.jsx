import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

// тема береться з контексту, props не потрібні
function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button type="button" className="theme-btn" onClick={toggleTheme}>
      {theme === "light" ? "🌙 Темна тема" : "☀️ Світла тема"}
    </button>
  );
}

export default ThemeToggle;

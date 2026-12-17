import { createContext, useState, useEffect } from "react";

// контекст теми: будь-який компонент може взяти theme і toggleTheme через useContext
export const ThemeContext = createContext(null);

const STORAGE_KEY = "theme";

// стартова тема: з localStorage, а якщо там нічого нема — світла
function getStartTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // localStorage може бути недоступний — тоді просто світла тема
  }
  return "light";
}

// провайдер обгортає дерево і отримує вкладені компоненти через children
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getStartTheme);

  useEffect(() => {
    // CSS дивиться на цей атрибут і міняє кольори
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // нічого страшного, тема просто не збережеться
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

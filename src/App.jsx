import { Routes, Route } from "react-router";
import { ThemeProvider } from "./context/ThemeContext";
import { FiltersProvider } from "./context/FiltersContext";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import LaunchDetailsPage from "./pages/LaunchDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";

// App тільки описує структуру: провайдери зверху, маршрути всередині
function App() {
  return (
    <ThemeProvider>
      <FiltersProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/launch/:id" element={<LaunchDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </FiltersProvider>
    </ThemeProvider>
  );
}

export default App;

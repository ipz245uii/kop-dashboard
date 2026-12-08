import KPICard from "./components/KPICard";
import LaunchesContainer from "./components/LaunchesContainer";
import useLaunches from "./hooks/useLaunches";

// KPI рахуються з реальних даних, хук викликається у батьківському компоненті
function App() {
  const { launches, loading } = useLaunches();


  const total = launches.length;
  const successful = launches.filter(
    (l) => l.status?.abbrev === "Success"
  ).length;
  const agencies = new Set(
    launches.map((l) => l.launch_service_provider?.name).filter(Boolean)
  ).size;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Space Launch Dashboard</h1>
        <p>Варіант 5</p>
      </header>

      {/* KPI з реальних даних */}
      <section className="kpi-row">
        <KPICard
          title="Запусків завантажено"
          value={loading ? "..." : total}
          sub="з API"
        />
        <KPICard
          title="Успішних"
          value={loading ? "..." : successful}
          sub={loading ? "" : `${total ? Math.round((successful / total) * 100) : 0}%`}
        />
        <KPICard
          title="Агентств"
          value={loading ? "..." : agencies}
          sub="унікальних"
        />
      </section>

      {/* Таблиця запусків */}
      <section className="widget full-width">
        <h2>Останні космічні запуски</h2>
        <p className="hint">Натисніть на заголовок колонки для сортування</p>
        <LaunchesContainer />
      </section>
    </div>
  );
}

export default App;

import { useForm } from "react-hook-form";
import KPICard from "./components/KPICard";
import FiltersForm from "./components/FiltersForm";
import LaunchesContainer from "./components/LaunchesContainer";
import useDebounce from "./hooks/useDebounce";
import useFetch from "./hooks/useFetch";
import { DEFAULT_FILTERS } from "./filterOptions";
import { API_HOST, LAUNCHES_ENDPOINT } from "./api";

// App тільки з'єднує все разом: форма -> debounce -> useFetch -> KPI і таблиця
function App() {
  // 1. форма, в ній зберігаються всі фільтри
  const { control, watch, reset, formState } = useForm({
    defaultValues: DEFAULT_FILTERS,
  });
  const filters = watch();

  // 2. пошук затримуємо, щоб запит не йшов на кожну літеру
  const debouncedSearch = useDebounce(filters.search, 400);

  // 3. url з трьох частин: хост + endpoint + параметри з форми
  const { data, loading, error } = useFetch(`${API_HOST}${LAUNCHES_ENDPOINT}`, {
    search: debouncedSearch.trim(),
    lsp__name: filters.agency,
    status__ids: filters.status,
    limit: filters.limit,
  });

  // 4. KPI рахуємо з тих самих даних, що й таблиця
  const launches = data?.results ?? [];
  const found = data?.count ?? 0;
  const successful = launches.filter(
    (l) => l.status?.abbrev === "Success"
  ).length;
  const agencies = new Set(
    launches.map((l) => l.launch_service_provider?.name).filter(Boolean)
  ).size;

  // поки вантажиться показуємо "…", при помилці "—"
  const kpi = (value) => (loading ? "…" : error ? "—" : value);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 Space Launch Dashboard</h1>
        <p>Лабораторна робота №3 - КОП, Варіант 5</p>
      </header>

      <section className="widget filters-widget">
        <FiltersForm
          control={control}
          onReset={() => reset()}
          canReset={formState.isDirty}
        />
      </section>

      <section className="kpi-row">
        <KPICard
          title="Знайдено за фільтром"
          value={kpi(found)}
          sub={loading || error ? "" : `показано ${launches.length}`}
        />
        <KPICard
          title="Успішних"
          value={kpi(successful)}
          sub={
            loading || error
              ? ""
              : `${launches.length ? Math.round((successful / launches.length) * 100) : 0}% від показаних`
          }
        />
        <KPICard title="Агентств" value={kpi(agencies)} sub="у вибірці" />
      </section>

      <section className="widget full-width">
        <h2>Космічні запуски</h2>
        <p className="hint">Натисніть на заголовок колонки для сортування</p>
        <LaunchesContainer
          launches={launches}
          loading={loading}
          error={error}
          onReset={() => reset()}
        />
      </section>
    </div>
  );
}

export default App;

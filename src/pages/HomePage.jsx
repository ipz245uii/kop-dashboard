import { useContext } from "react";
import { FiltersContext } from "../context/FiltersContext";
import KPICard from "../components/KPICard";
import FiltersForm from "../components/FiltersForm";
import LaunchesContainer from "../components/LaunchesContainer";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import { API_HOST, LAUNCHES_ENDPOINT } from "../api";

// головна сторінка: фільтри -> debounce -> useFetch -> KPI і таблиця
function HomePage() {
  // фільтри беремо з контексту
  const { filters } = useContext(FiltersContext);

  // пошук затримуємо, щоб запит не йшов на кожну літеру
  const debouncedSearch = useDebounce(filters.search, 400);

  // url з трьох частин: хост + endpoint + параметри з форми
  const { data, loading, error } = useFetch(`${API_HOST}${LAUNCHES_ENDPOINT}`, {
    search: debouncedSearch.trim(),
    lsp__name: filters.agency,
    status__ids: filters.status,
    limit: filters.limit,
  });

  // KPI рахуємо з тих самих даних, що й таблиця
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
    <>
      <section className="widget filters-widget">
        <FiltersForm />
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
        <p className="hint">
          Натисніть на рядок, щоб відкрити деталі. Заголовок колонки — сортування.
        </p>
        <LaunchesContainer launches={launches} loading={loading} error={error} />
      </section>
    </>
  );
}

export default HomePage;

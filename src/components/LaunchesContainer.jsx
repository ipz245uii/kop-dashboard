import { useState, useContext } from "react";
import { useNavigate } from "react-router";
import { FiltersContext } from "../context/FiltersContext";
import LaunchesTable from "./LaunchesTable";

// звідки брати значення для сортування по кожній колонці
const SORT_GETTERS = {
  name: (launch) => launch.name,
  agency: (launch) => launch.launch_service_provider?.name,
  net: (launch) => launch.net,
};

// порівнюємо як рядки
// дата в ISO форматі (2024-03-15T10:00:00Z) так сортується правильно
function compareValues(a, b) {
  return String(a ?? "").localeCompare(String(b ?? ""));
}

// контейнер: сортування, стани loading / error / empty і перехід на деталі
// дані приходять через props з HomePage
function LaunchesContainer({ launches, loading, error }) {
  const navigate = useNavigate();
  const { reset } = useContext(FiltersContext);

  const [sortField, setSortField] = useState("net");
  const [sortDir, setSortDir] = useState("desc");

  function handleSort(field) {
    if (field === sortField) {
      // та сама колонка — міняємо напрямок
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      // нова колонка — починаємо з asc
      setSortField(field);
      setSortDir("asc");
    }
  }

  // дрілдаун: id іде в адресу, а сторінка деталей дістане його через useParams
  function handleSelect(id) {
    navigate(`/launch/${id}`);
  }

  // sorted — це копія масиву, оригінал launches не міняємо
  const getValue = SORT_GETTERS[sortField];
  const sorted = [...launches].sort((a, b) =>
    sortDir === "asc"
      ? compareValues(getValue(a), getValue(b))
      : compareValues(getValue(b), getValue(a))
  );

  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Завантаження...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box error">
        <p>❌ Не вдалося завантажити дані: {error}</p>
        <p className="state-hint">Змініть фільтри або спробуйте пізніше.</p>
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div className="state-box">
        <p>Нічого не знайдено 🚀</p>
        <p className="state-hint">Спробуйте інший пошук або скиньте фільтри.</p>
        <button type="button" className="reset-btn" onClick={reset}>
          Скинути фільтри
        </button>
      </div>
    );
  }

  return (
    <LaunchesTable
      launches={sorted}
      sortField={sortField}
      sortDir={sortDir}
      onSort={handleSort}
      onSelect={handleSelect}
    />
  );
}

export default LaunchesContainer;

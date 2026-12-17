// Container component(логіка сортування)
import { useState } from "react";
import useLaunches from "../hooks/useLaunches";
import LaunchesTable from "./LaunchesTable";

function LaunchesContainer() {
  const { launches, loading, error } = useLaunches();
  const [sortField, setSortField] = useState("net");
  const [sortDir, setSortDir] = useState("desc");

  function handleSort(field) {
    if (field === sortField) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  // Derived state - не мутуєм оригінальний масив
  const sorted = [...launches].sort((a, b) => {
    let aVal = a[sortField] ?? "";
    let bVal = b[sortField] ?? "";
    if (sortField === "net") {
      aVal = new Date(aVal).getTime();
      bVal = new Date(bVal).getTime();
    } else {
      aVal = aVal.toString().toLowerCase();
      bVal = bVal.toString().toLowerCase();
    }
    if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
    if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Завантаження запусків...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box error">
        <p>❌ Помилка: {error}</p>
        <p>Перевірте з'єднання з інтернетом</p>
      </div>
    );
  }

  return (
    <LaunchesTable
      launches={sorted}
      sortField={sortField}
      sortDir={sortDir}
      onSort={handleSort}
    />
  );
}

export default LaunchesContainer;

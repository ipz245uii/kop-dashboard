// Presentational component
function LaunchesTable({ launches, sortField, sortDir, onSort }) {
  function SortBtn({ field, label }) {
    const active = sortField === field;
    return (
      <button
        className={`sort-btn ${active ? "active" : ""}`}
        onClick={() => onSort(field)}
      >
        {label} {active ? (sortDir === "asc" ? "▲" : "▼") : ""}
      </button>
    );
  }

  if (launches.length === 0) {
    return <p className="empty">Даних немає</p>;
  }

  return (
    <table className="launches-table">
      <thead>
        <tr>
          <th><SortBtn field="name" label="Місія" /></th>
          <th>Агентство</th>
          <th>Ракета</th>
          <th><SortBtn field="net" label="Дата" /></th>
          <th>Статус</th>
          <th>Майданчик</th>
        </tr>
      </thead>
      <tbody>
        {launches.map((launch) => (
          <tr key={launch.id}>
            <td>{launch.name}</td>
            <td>{launch.launch_service_provider?.name ?? "—"}</td>
            <td>{launch.rocket?.configuration?.name ?? "—"}</td>
            <td>{launch.net ? new Date(launch.net).toLocaleDateString("uk-UA") : "—"}</td>
            <td>
              <span className={`status status-${launch.status?.abbrev?.toLowerCase()}`}>
                {launch.status?.name ?? "—"}
              </span>
            </td>
            <td>{launch.pad?.location?.name ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LaunchesTable;

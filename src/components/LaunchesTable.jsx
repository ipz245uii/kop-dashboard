// тільки відображення таблиці, без логіки

const STATUS_CLASS = {
  Success: "status-success",
  Failure: "status-failure",
  "Partial Failure": "status-partial",
  TBD: "status-tbd",
  Go: "status-go",
};

// кнопку сортування винесли окремо, щоб вона не створювалась заново на кожному рендері
function SortButton({ field, label, sortField, sortDir, onSort }) {
  const active = sortField === field;
  return (
    <button
      type="button"
      className={`sort-btn ${active ? "active" : ""}`}
      onClick={() => onSort(field)}
    >
      {label} {active ? (sortDir === "asc" ? "▲" : "▼") : ""}
    </button>
  );
}

function LaunchesTable({ launches, sortField, sortDir, onSort }) {
  const sortProps = { sortField, sortDir, onSort };

  return (
    <table className="launches-table">
      <thead>
        <tr>
          <th>
            <SortButton field="name" label="Місія" {...sortProps} />
          </th>
          <th>
            <SortButton field="agency" label="Агентство" {...sortProps} />
          </th>
          <th>Ракета</th>
          <th>
            <SortButton field="net" label="Дата" {...sortProps} />
          </th>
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
            <td>
              {launch.net
                ? new Date(launch.net).toLocaleDateString("uk-UA")
                : "—"}
            </td>
            <td>
              <span
                className={`status ${STATUS_CLASS[launch.status?.abbrev] ?? ""}`}
              >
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

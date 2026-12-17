import { Link } from "react-router";
import StatusBadge from "./StatusBadge";

// тільки відображення таблиці, без логіки даних
// клік по рядку повідомляє батька через onSelect, а як саме перейти — вирішує він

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

function LaunchesTable({ launches, sortField, sortDir, onSort, onSelect }) {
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
          <tr
            key={launch.id}
            className="clickable"
            onClick={() => onSelect(launch.id)}
          >
            <td>
              {/* Link потрібен для клавіатури і "відкрити в новій вкладці",
                  stopPropagation — щоб клік не спрацював двічі (Link + рядок) */}
              <Link
                to={`/launch/${launch.id}`}
                className="row-link"
                onClick={(e) => e.stopPropagation()}
              >
                {launch.name}
              </Link>
            </td>
            <td>{launch.launch_service_provider?.name ?? "—"}</td>
            <td>{launch.rocket?.configuration?.name ?? "—"}</td>
            <td>
              {launch.net
                ? new Date(launch.net).toLocaleDateString("uk-UA")
                : "—"}
            </td>
            <td>
              <StatusBadge status={launch.status} />
            </td>
            <td>{launch.pad?.location?.name ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LaunchesTable;

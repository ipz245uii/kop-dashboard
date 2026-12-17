const STATUS_CLASS = {
  Success: "status-success",
  Failure: "status-failure",
  "Partial Failure": "status-partial",
  TBD: "status-tbd",
  Go: "status-go",
};

// кольоровий бейдж статусу, використовується і в таблиці, і на сторінці деталей
function StatusBadge({ status }) {
  return (
    <span className={`status ${STATUS_CLASS[status?.abbrev] ?? ""}`}>
      {status?.name ?? "—"}
    </span>
  );
}

export default StatusBadge;

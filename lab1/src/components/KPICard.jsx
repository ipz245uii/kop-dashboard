function KPICard({ title, value, change }) {
  const isPositive = change >= 0;

  return (
    <div className="kpi-card">
      <h3>{title}</h3>
      <p className="kpi-value">{value}</p>
      <p className={isPositive ? "positive" : "negative"}>
        {isPositive ? "▲" : "▼"} {Math.abs(change)}%
      </p>
    </div>
  );
}

export default KPICard;

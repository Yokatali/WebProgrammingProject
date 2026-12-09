function StatCard({ label, value, color }) {
  return (
    <div className="card stat-card" style={{ borderTopColor: color }}>
      <span className="muted">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default StatCard;

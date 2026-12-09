import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi.js";
import { useAuth } from "../context/AuthContext.jsx";
import { STATUSES, formatDate } from "../utils/format.js";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import StatCard from "../components/StatCard.jsx";
import StatusChart from "../components/StatusChart.jsx";

function Dashboard() {
  const { user } = useAuth();
  const { data, loading, error } = useApi("/applications/stats");

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Welcome back, {user.name}.</p>
        </div>
        <Link to="/applications/new" className="btn">
          + Add application
        </Link>
      </div>

      <div className="stat-grid">
        <StatCard label="Total" value={data.total} color="var(--text)" />
        {STATUSES.map((status) => (
          <StatCard
            key={status}
            label={status}
            value={data.counts[status]}
            color={`var(--${status.toLowerCase()})`}
          />
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="card">
          <h2>Applications by status</h2>
          {data.total === 0 ? (
            <p className="muted">No applications yet.</p>
          ) : (
            <StatusChart counts={data.counts} />
          )}
        </section>

        <section className="card">
          <h2>Deadlines in the next 14 days</h2>
          {data.upcoming.length === 0 ? (
            <p className="muted">No upcoming deadlines.</p>
          ) : (
            <ul className="deadline-list">
              {data.upcoming.map((app) => (
                <li key={app._id}>
                  <span>
                    {app.company?.name} · {app.position}
                  </span>
                  <strong>{formatDate(app.deadline)}</strong>
                </li>
              ))}
            </ul>
          )}
          <Link to="/applications">See all applications</Link>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;

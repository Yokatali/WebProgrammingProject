import { useState } from "react";
import { useApi } from "../hooks/useApi.js";
import StatCard from "../components/StatCard.jsx";
import AdminCompanies from "../components/AdminCompanies.jsx";
import AdminReviews from "../components/AdminReviews.jsx";
import AdminUsers from "../components/AdminUsers.jsx";

function AdminPanel() {
  const [tab, setTab] = useState("companies");
  const { data: stats, reload } = useApi("/admin/stats");

  return (
    <div>
      <h1>Admin panel</h1>

      {stats && (
        <div className="stat-grid admin-stats">
          <StatCard label="Users" value={stats.users} color="var(--primary)" />
          <StatCard label="Companies" value={stats.companies} color="var(--offer)" />
          <StatCard label="Pending" value={stats.pending} color="var(--interview)" />
          <StatCard label="Reviews" value={stats.reviews} color="var(--planned)" />
          <StatCard label="Applications" value={stats.applications} color="var(--text)" />
        </div>
      )}

      <div className="tabs">
        <button className={tab === "companies" ? "tab active" : "tab"} onClick={() => setTab("companies")}>
          Companies
        </button>
        <button className={tab === "reviews" ? "tab active" : "tab"} onClick={() => setTab("reviews")}>
          Reviews
        </button>
        <button className={tab === "users" ? "tab active" : "tab"} onClick={() => setTab("users")}>
          Users
        </button>
      </div>

      {tab === "companies" && <AdminCompanies onChange={reload} />}
      {tab === "reviews" && <AdminReviews onChange={reload} />}
      {tab === "users" && <AdminUsers />}
    </div>
  );
}

export default AdminPanel;

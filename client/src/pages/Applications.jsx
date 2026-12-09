import { useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi.js";
import { apiRequest } from "../api.js";
import { formatDate } from "../utils/format.js";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import FilterBar from "../components/FilterBar.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";

function Applications() {
  const [filters, setFilters] = useState({ q: "", status: "", sort: "deadline" });
  const [toDelete, setToDelete] = useState(null);
  const [actionError, setActionError] = useState("");

  // filtreler degisince adres degisir, useApi tekrar yukler
  const params = new URLSearchParams(filters).toString();
  const { data: applications, setData, loading, error } = useApi(`/applications?${params}`);

  async function changeStatus(id, status) {
    setActionError("");
    try {
      const updated = await apiRequest(`/applications/${id}/status`, {
        method: "PATCH",
        body: { status },
      });
      setData(applications.map((app) => (app._id === id ? updated : app)));
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function confirmDelete() {
    setActionError("");
    try {
      await apiRequest(`/applications/${toDelete._id}`, { method: "DELETE" });
      setData(applications.filter((app) => app._id !== toDelete._id));
    } catch (err) {
      setActionError(err.message);
    }
    setToDelete(null);
  }

  return (
    <div>
      <div className="page-header">
        <h1>My applications</h1>
        <Link to="/applications/new" className="btn">
          + Add application
        </Link>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />
      <ErrorMessage message={actionError} />

      {loading && !applications && <Loading />}
      {error && <ErrorMessage message={error} />}

      {applications && applications.length === 0 && (
        <p className="muted">No applications found.</p>
      )}

      {applications && applications.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>
                    <span className="avatar">{app.company?.name[0]}</span>
                    {app.company?.name}
                  </td>
                  <td>{app.position}</td>
                  <td>{formatDate(app.deadline)}</td>
                  <td>
                    <StatusBadge
                      status={app.status}
                      onChange={(status) => changeStatus(app._id, status)}
                    />
                  </td>
                  <td className="actions">
                    <Link to={`/applications/${app._id}/edit`}>Edit</Link>
                    <button className="link-button danger" onClick={() => setToDelete(app)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {toDelete && (
        <ConfirmDialog
          message={`Delete the application for ${toDelete.position} at ${toDelete.company?.name}?`}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default Applications;

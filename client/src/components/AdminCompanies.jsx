import { useState } from "react";
import { useApi } from "../hooks/useApi.js";
import { apiRequest } from "../api.js";
import Loading from "./Loading.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import ConfirmDialog from "./ConfirmDialog.jsx";

function AdminCompanies({ onChange }) {
  const [status, setStatus] = useState("pending");
  const { data: companies, loading, error, reload } = useApi(`/admin/companies?status=${status}`);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [actionError, setActionError] = useState("");

  async function save(company) {
    setActionError("");
    try {
      const { name, sector, city, website, status } = company;
      await apiRequest(`/companies/${company._id}`, {
        method: "PUT",
        body: { name, sector, city, website, status },
      });
      setEditing(null);
      reload();
      onChange();
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function confirmDelete() {
    setActionError("");
    try {
      await apiRequest(`/companies/${toDelete._id}`, { method: "DELETE" });
      reload();
      onChange();
    } catch (err) {
      setActionError(err.message);
    }
    setToDelete(null);
  }

  function handleEditChange(e) {
    setEditing({ ...editing, [e.target.name]: e.target.value });
  }

  return (
    <div>
      <div className="filter-bar admin-filter">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending suggestions</option>
          <option value="approved">Approved companies</option>
          <option value="">All companies</option>
        </select>
      </div>

      <ErrorMessage message={actionError} />
      {loading && !companies && <Loading />}
      {error && <ErrorMessage message={error} />}
      {companies && companies.length === 0 && <p className="muted">No companies here.</p>}

      {companies && companies.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Sector</th>
                <th>City</th>
                <th>Website</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company) =>
                editing?._id === company._id ? (
                  <tr key={company._id}>
                    <td><input name="name" value={editing.name} onChange={handleEditChange} /></td>
                    <td><input name="sector" value={editing.sector} onChange={handleEditChange} /></td>
                    <td><input name="city" value={editing.city} onChange={handleEditChange} /></td>
                    <td><input name="website" value={editing.website} onChange={handleEditChange} /></td>
                    <td>{company.status}</td>
                    <td className="actions">
                      <button className="link-button" onClick={() => save(editing)}>Save</button>
                      <button className="link-button" onClick={() => setEditing(null)}>Cancel</button>
                    </td>
                  </tr>
                ) : (
                  <tr key={company._id}>
                    <td>
                      {company.name}
                      {company.suggestedBy && (
                        <div className="muted suggested-by">by {company.suggestedBy.name}</div>
                      )}
                    </td>
                    <td>{company.sector || "-"}</td>
                    <td>{company.city || "-"}</td>
                    <td className="website-cell">{company.website || "-"}</td>
                    <td>{company.status}</td>
                    <td className="actions">
                      {company.status === "pending" && (
                        <button className="link-button approve" onClick={() => save({ ...company, status: "approved" })}>
                          Approve
                        </button>
                      )}
                      <button className="link-button" onClick={() => setEditing(company)}>Edit</button>
                      <button className="link-button danger" onClick={() => setToDelete(company)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}

      {toDelete && (
        <ConfirmDialog
          message={`Delete ${toDelete.name}? Its reviews will be deleted too.`}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default AdminCompanies;

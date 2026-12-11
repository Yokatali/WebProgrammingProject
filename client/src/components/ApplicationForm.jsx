import { useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi.js";
import { STATUSES } from "../utils/format.js";
import ErrorMessage from "./ErrorMessage.jsx";

const emptyForm = {
  company: "",
  position: "",
  appliedAt: "",
  deadline: "",
  status: "Planned",
  postingUrl: "",
  notes: "",
};

function ApplicationForm({ initialValues = emptyForm, submitLabel, onSubmit }) {
  const [form, setForm] = useState(initialValues);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const { data: companies } = useApi("/companies");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <ErrorMessage message={error} />

      <div className="form-row">
        <label>
          Company
          <select name="company" value={form.company} onChange={handleChange} required>
            <option value="">Choose a company</option>
            {companies?.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="muted small">
        Company not in the list? <Link to="/companies">Suggest it</Link>
      </p>

      <label>
        Position
        <input name="position" value={form.position} onChange={handleChange} required />
      </label>

      <div className="form-row">
        <label>
          Applied on
          <input type="date" name="appliedAt" value={form.appliedAt} onChange={handleChange} />
        </label>

        <label>
          Deadline
          <input type="date" name="deadline" value={form.deadline} onChange={handleChange} />
        </label>
      </div>

      <label>
        Posting link
        <input type="url" name="postingUrl" value={form.postingUrl} onChange={handleChange} />
      </label>

      <label>
        Notes
        <textarea name="notes" rows="4" value={form.notes} onChange={handleChange} />
      </label>

      <div className="form-actions">
        <Link to="/applications" className="btn btn-outline">
          Cancel
        </Link>
        <button className="btn" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;

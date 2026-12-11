import { useState } from "react";
import { apiRequest } from "../api.js";
import ErrorMessage from "./ErrorMessage.jsx";

const emptyForm = { name: "", sector: "", city: "", website: "" };

function SuggestCompanyForm({ onDone }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const company = await apiRequest("/companies", { method: "POST", body: form });
      setForm(emptyForm);
      onDone(company);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card form suggest-form" onSubmit={handleSubmit}>
      <h2>Suggest a company</h2>
      <ErrorMessage message={error} />

      <div className="form-row">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Sector
          <input name="sector" value={form.sector} onChange={handleChange} />
        </label>
      </div>

      <div className="form-row">
        <label>
          Website
          <input type="url" name="website" value={form.website} onChange={handleChange} />
        </label>
        <label>
          City
          <input name="city" value={form.city} onChange={handleChange} />
        </label>
      </div>

      <div className="form-actions">
        <button className="btn" disabled={saving}>
          {saving ? "Sending..." : "Send suggestion"}
        </button>
      </div>
    </form>
  );
}

export default SuggestCompanyForm;

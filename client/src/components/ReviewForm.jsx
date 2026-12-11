import { useState } from "react";
import StarRating from "./StarRating.jsx";
import ErrorMessage from "./ErrorMessage.jsx";

const emptyForm = {
  rating: 0,
  department: "",
  internshipYear: "",
  paid: false,
  comment: "",
};

function ReviewForm({ initialValues = emptyForm, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialValues);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.rating === 0) {
      setError("Please choose a rating");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onSubmit({ ...form, internshipYear: form.internshipYear || null });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <ErrorMessage message={error} />

      <div className="rating-field">
        Rating
        <StarRating value={form.rating} onChange={(rating) => setForm({ ...form, rating })} />
      </div>

      <div className="form-row">
        <label>
          Department
          <input name="department" value={form.department} onChange={handleChange} />
        </label>
        <label>
          Internship year
          <input
            type="number"
            name="internshipYear"
            min="2000"
            max="2100"
            value={form.internshipYear}
            onChange={handleChange}
          />
        </label>
      </div>

      <label className="checkbox">
        <input
          type="checkbox"
          checked={form.paid}
          onChange={(e) => setForm({ ...form, paid: e.target.checked })}
        />
        It was a paid internship
      </label>

      <label>
        Comment
        <textarea name="comment" rows="4" value={form.comment} onChange={handleChange} required />
      </label>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button className="btn" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ReviewForm;

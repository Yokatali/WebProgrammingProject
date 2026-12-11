import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi.js";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../api.js";
import { formatDate } from "../utils/format.js";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import StarRating from "../components/StarRating.jsx";
import ReviewForm from "../components/ReviewForm.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";

function CompanyPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const company = useApi(`/companies/${id}`);
  const reviews = useApi(`/reviews?company=${id}`);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [actionError, setActionError] = useState("");

  if (company.loading || reviews.loading) return <Loading />;
  if (company.error) return <ErrorMessage message={company.error} />;
  if (reviews.error) return <ErrorMessage message={reviews.error} />;

  const { average, count } = reviews.data;
  const list = reviews.data.reviews;
  const myReview = list.find((r) => r.user?._id === user.id);

  async function addReview(form) {
    await apiRequest("/reviews", { method: "POST", body: { ...form, company: id } });
    reviews.reload();
  }

  async function updateReview(form) {
    await apiRequest(`/reviews/${editing._id}`, { method: "PUT", body: form });
    setEditing(null);
    reviews.reload();
  }

  async function confirmDelete() {
    setActionError("");
    try {
      await apiRequest(`/reviews/${toDelete._id}`, { method: "DELETE" });
      reviews.reload();
    } catch (err) {
      setActionError(err.message);
    }
    setToDelete(null);
  }

  return (
    <div className="form-page">
      <Link to="/companies">← All companies</Link>

      <div className="card company-header">
        <h1>{company.data.name}</h1>
        <p className="muted">
          {company.data.sector || "-"} · {company.data.city || "-"}
        </p>
        {company.data.website && (
          <a href={company.data.website} target="_blank" rel="noreferrer">
            {company.data.website}
          </a>
        )}
        <div className="rating-summary">
          <StarRating value={average} />
          <strong>{average}</strong>
          <span className="muted">({count} reviews)</span>
        </div>
      </div>

      {!myReview && (
        <section>
          <h2>Write a review</h2>
          <ReviewForm submitLabel="Add review" onSubmit={addReview} />
        </section>
      )}

      <section>
        <h2>Reviews</h2>
        <ErrorMessage message={actionError} />
        {list.length === 0 && <p className="muted">No reviews yet. Be the first!</p>}

        {list.map((review) =>
          editing?._id === review._id ? (
            <ReviewForm
              key={review._id}
              initialValues={{
                rating: review.rating,
                department: review.department,
                internshipYear: review.internshipYear || "",
                paid: review.paid,
                comment: review.comment,
              }}
              submitLabel="Save review"
              onSubmit={updateReview}
              onCancel={() => setEditing(null)}
            />
          ) : (
            <div key={review._id} className="card review">
              <div className="review-top">
                <StarRating value={review.rating} />
                <span className="muted">{formatDate(review.createdAt)}</span>
              </div>
              <p>{review.comment}</p>
              <p className="muted small">
                {review.user?.name}
                {review.department && ` · ${review.department}`}
                {review.internshipYear && ` · ${review.internshipYear}`}
                {` · ${review.paid ? "Paid" : "Unpaid"}`}
              </p>
              <div className="actions">
                {review === myReview && (
                  <button className="link-button" onClick={() => setEditing(review)}>
                    Edit
                  </button>
                )}
                {(review === myReview || user.role === "admin") && (
                  <button className="link-button danger" onClick={() => setToDelete(review)}>
                    Delete
                  </button>
                )}
              </div>
            </div>
          )
        )}
      </section>

      {toDelete && (
        <ConfirmDialog
          message="Delete this review?"
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default CompanyPage;

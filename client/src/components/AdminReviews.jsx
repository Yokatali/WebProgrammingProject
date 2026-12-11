import { useState } from "react";
import { useApi } from "../hooks/useApi.js";
import { apiRequest } from "../api.js";
import { formatDate } from "../utils/format.js";
import Loading from "./Loading.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import ConfirmDialog from "./ConfirmDialog.jsx";

function AdminReviews({ onChange }) {
  const { data: reviews, loading, error, reload } = useApi("/admin/reviews");
  const [toDelete, setToDelete] = useState(null);
  const [actionError, setActionError] = useState("");

  async function confirmDelete() {
    setActionError("");
    try {
      await apiRequest(`/reviews/${toDelete._id}`, { method: "DELETE" });
      reload();
      onChange();
    } catch (err) {
      setActionError(err.message);
    }
    setToDelete(null);
  }

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <ErrorMessage message={actionError} />
      {reviews.length === 0 && <p className="muted">No reviews yet.</p>}

      {reviews.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>User</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review._id}>
                  <td>{review.company?.name}</td>
                  <td>{review.user?.name}</td>
                  <td>{review.rating} ★</td>
                  <td className="comment-cell">{review.comment}</td>
                  <td>{formatDate(review.createdAt)}</td>
                  <td>
                    <button className="link-button danger" onClick={() => setToDelete(review)}>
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
          message="Delete this review?"
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default AdminReviews;

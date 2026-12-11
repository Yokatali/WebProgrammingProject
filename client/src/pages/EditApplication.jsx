import { useNavigate, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi.js";
import { apiRequest } from "../api.js";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import ApplicationForm from "../components/ApplicationForm.jsx";

function toInputDate(value) {
  return value ? value.slice(0, 10) : "";
}

function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: app, loading, error } = useApi(`/applications/${id}`);

  async function handleSubmit(form) {
    await apiRequest(`/applications/${id}`, { method: "PUT", body: form });
    navigate("/applications");
  }

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  const initialValues = {
    company: app.company?._id || "",
    position: app.position,
    appliedAt: toInputDate(app.appliedAt),
    deadline: toInputDate(app.deadline),
    status: app.status,
    postingUrl: app.postingUrl,
    notes: app.notes,
  };

  return (
    <div className="form-page">
      <h1>Edit application</h1>
      <ApplicationForm
        initialValues={initialValues}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default EditApplication;

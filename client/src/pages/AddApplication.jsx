import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api.js";
import ApplicationForm from "../components/ApplicationForm.jsx";

function AddApplication() {
  const navigate = useNavigate();

  async function handleSubmit(form) {
    await apiRequest("/applications", { method: "POST", body: form });
    navigate("/applications");
  }

  return (
    <div className="form-page">
      <h1>Add application</h1>
      <ApplicationForm submitLabel="Add application" onSubmit={handleSubmit} />
    </div>
  );
}

export default AddApplication;

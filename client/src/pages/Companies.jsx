import { useState } from "react";
import { useApi } from "../hooks/useApi.js";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import CompanyCard from "../components/CompanyCard.jsx";
import SuggestCompanyForm from "../components/SuggestCompanyForm.jsx";

function Companies() {
  const [filters, setFilters] = useState({ q: "", sector: "", city: "" });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const params = new URLSearchParams(filters).toString();
  const { data: companies, loading, error, reload } = useApi(`/companies?${params}`);
  const { data: options } = useApi("/companies/filters");

  function handleChange(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  function handleSuggested(company) {
    setShowForm(false);
    if (company.status === "approved") {
      setMessage(`${company.name} was added.`);
      reload();
    } else {
      setMessage(`Thanks! ${company.name} will be listed after an admin approves it.`);
    }
  }

  return (
    <div>
      <div className="page-header">
        <h1>Companies</h1>
        <button className="btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close" : "+ Suggest a company"}
        </button>
      </div>

      {message && <p className="success">{message}</p>}
      {showForm && <SuggestCompanyForm onDone={handleSuggested} />}

      <div className="filter-bar">
        <input
          name="q"
          placeholder="Search company"
          value={filters.q}
          onChange={handleChange}
        />
        <select name="sector" value={filters.sector} onChange={handleChange}>
          <option value="">Sector: All</option>
          {options?.sectors.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select name="city" value={filters.city} onChange={handleChange}>
          <option value="">City: All</option>
          {options?.cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {loading && !companies && <Loading />}
      {error && <ErrorMessage message={error} />}

      {companies && companies.length === 0 && (
        <p className="muted">No companies found.</p>
      )}

      {companies && companies.length > 0 && (
        <div className="company-grid">
          {companies.map((company) => (
            <CompanyCard key={company._id} company={company} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Companies;

import { Link } from "react-router-dom";

function CompanyCard({ company }) {
  return (
    <Link to={`/companies/${company._id}`} className="card company-card">
      <span className="avatar">{company.name[0]}</span>
      <div>
        <h3>{company.name}</h3>
        <p className="muted">
          {company.sector || "-"} · {company.city || "-"}
        </p>
      </div>
    </Link>
  );
}

export default CompanyCard;

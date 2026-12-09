import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Landing() {
  const { user } = useAuth();

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <main className="landing">
      <h1>InternTrack</h1>
      <p className="muted">
        Track your internship applications, never miss a deadline and read
        what other students say about companies.
      </p>
      <div className="landing-actions">
        <Link to="/register" className="btn">Get started</Link>
        <Link to="/login" className="btn btn-outline">Log in</Link>
      </div>
    </main>
  );
}

export default Landing;

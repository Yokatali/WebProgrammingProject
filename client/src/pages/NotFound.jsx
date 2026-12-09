import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="landing">
      <h1>404</h1>
      <p className="muted">This page does not exist.</p>
      <Link to="/" className="btn">Go home</Link>
    </main>
  );
}

export default NotFound;

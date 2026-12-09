import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/dashboard" className="logo">InternTrack</NavLink>
        <nav className="nav-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/applications">Applications</NavLink>
          <NavLink to="/companies">Companies</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          {user.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
          <button className="link-button" onClick={handleLogout}>Log out</button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

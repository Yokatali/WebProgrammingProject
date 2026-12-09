import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/dashboard" className="logo">InternTrack</NavLink>
        <nav className="nav-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/applications">Applications</NavLink>
          <NavLink to="/companies">Companies</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/admin">Admin</NavLink>
          <button className="link-button">Log out</button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

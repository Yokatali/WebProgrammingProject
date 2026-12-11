import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../api.js";
import { formatDate } from "../utils/format.js";
import ErrorMessage from "../components/ErrorMessage.jsx";

function Profile() {
  const { user, setUser } = useAuth();
  const [info, setInfo] = useState({
    name: user.name,
    department: user.department || "",
    year: user.year || "",
  });
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });
  const [infoMessage, setInfoMessage] = useState("");
  const [infoError, setInfoError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function handleInfoChange(e) {
    setInfo({ ...info, [e.target.name]: e.target.value });
  }

  function handlePasswordChange(e) {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  }

  async function saveInfo(e) {
    e.preventDefault();
    setInfoMessage("");
    setInfoError("");
    try {
      const body = { ...info, year: Number(info.year) || null };
      const data = await apiRequest("/users/me", { method: "PUT", body });
      setUser(data.user);
      setInfoMessage("Profile saved.");
    } catch (err) {
      setInfoError(err.message);
    }
  }

  async function savePassword(e) {
    e.preventDefault();
    setPasswordMessage("");
    setPasswordError("");
    try {
      await apiRequest("/users/me", { method: "PUT", body: passwords });
      setPasswords({ currentPassword: "", newPassword: "" });
      setPasswordMessage("Password changed.");
    } catch (err) {
      setPasswordError(err.message);
    }
  }

  return (
    <div className="form-page">
      <h1>Profile</h1>
      <p className="muted">
        {user.email} · {user.role} · member since {formatDate(user.createdAt)}
      </p>

      <form className="card form profile-card" onSubmit={saveInfo}>
        <h2>My information</h2>
        {infoMessage && <p className="success">{infoMessage}</p>}
        <ErrorMessage message={infoError} />

        <label>
          Name
          <input name="name" value={info.name} onChange={handleInfoChange} required />
        </label>

        <div className="form-row">
          <label>
            Department
            <input name="department" value={info.department} onChange={handleInfoChange} />
          </label>
          <label>
            Year
            <select name="year" value={info.year} onChange={handleInfoChange}>
              <option value="">-</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </label>
        </div>

        <div className="form-actions">
          <button className="btn">Save profile</button>
        </div>
      </form>

      <form className="card form profile-card" onSubmit={savePassword}>
        <h2>Change password</h2>
        {passwordMessage && <p className="success">{passwordMessage}</p>}
        <ErrorMessage message={passwordError} />

        <label>
          Current password
          <input
            type="password"
            name="currentPassword"
            value={passwords.currentPassword}
            onChange={handlePasswordChange}
            required
          />
        </label>

        <label>
          New password
          <input
            type="password"
            minLength="6"
            name="newPassword"
            value={passwords.newPassword}
            onChange={handlePasswordChange}
            required
          />
        </label>

        <div className="form-actions">
          <button className="btn">Change password</button>
        </div>
      </form>
    </div>
  );
}

export default Profile;

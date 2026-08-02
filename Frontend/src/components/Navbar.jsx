import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  const displayName = user.name || user.email || "User";

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-container">
        <div className="sidebar-scroll">
          <div className="profile">
            <div className="avatar">{displayName.charAt(0).toUpperCase()}</div>
            <div>
              <h4>{displayName}</h4>
              <span className="role-badge">{user.role}</span>
            </div>
          </div>

          <nav className="nav-links">
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/car-models" className={linkClass}>
              Car Models
            </NavLink>
            <NavLink to="/products" className={linkClass}>
              View Spare Parts
            </NavLink>
            <NavLink to="/add-spare-part" className={linkClass}>
              Add Spare Part
            </NavLink>
            <NavLink to="/history" className={linkClass}>
              Sales History
            </NavLink>
            {user.role === "ADMIN" && (
              <NavLink to="/users" className={linkClass}>
                Manage Users
              </NavLink>
            )}
          </nav>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Navbar;


import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  color: isActive ? "#0f766e" : "#1f2937",
  fontWeight: isActive ? "700" : "500",
  textDecoration: "none",
});

function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const isAdmin =
    currentUser?.email?.toLowerCase() ===
    "rishiadmin@gmail.com";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    navigate("/login");
    window.location.reload();
  };

  return (
    <header className="navbar">
      <div className="brand">
        Passenger Accessibility Services
      </div>

      <nav className="nav-links">
        <NavLink to="/" style={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/services" style={linkStyle}>
          Services
        </NavLink>

        {isLoggedIn && (
          <>
            <NavLink to="/request" style={linkStyle}>
              Request Form
            </NavLink>

            <NavLink to="/status" style={linkStyle}>
              Status
            </NavLink>

            <NavLink to="/history" style={linkStyle}>
              History
            </NavLink>

            <NavLink to="/dashboard" style={linkStyle}>
              Dashboard
            </NavLink>
          </>
        )}

        <NavLink to="/faq" style={linkStyle}>
          FAQ
        </NavLink>

        {isAdmin && (
          <>
            <NavLink to="/staff" style={linkStyle}>
              Staff
            </NavLink>

            <NavLink to="/admin" style={linkStyle}>
              Admin
            </NavLink>
          </>
        )}

        {!isLoggedIn && (
          <>
            <NavLink to="/login" style={linkStyle}>
              Login
            </NavLink>

            <NavLink to="/signup" style={linkStyle}>
              Sign Up
            </NavLink>
          </>
        )}

        {isLoggedIn && (
          <button
            className="btn secondary"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}

export default Navbar;

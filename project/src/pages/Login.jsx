
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (
      email === "rishiadmin@gmail.com" &&
      password === "rishi"
    ) {
      const adminUser = {
        name: "Admin",
        email: "rishiadmin@gmail.com",
        role: "admin",
      };

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem(
        "currentUser",
        JSON.stringify(adminUser)
      );

      navigate("/admin", { replace: true });
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.email.trim().toLowerCase() === email &&
        u.password === password
    );

    if (!user) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="container">
      <div className="form-shell">
        <form
          className="form-card"
          onSubmit={handleSubmit}
        >
          <h2>Login</h2>

          <p className="subtext">
            Sign in to access Passenger Accessibility
            Services.
          </p>

          <div className="form-grid">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn primary block"
            >
              Login
            </button>
          </div>

          <p
            className="muted"
            style={{
              marginTop: "18px",
              textAlign: "center",
            }}
          >
            Don't have an account?{" "}
            <Link to="/signup">
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;

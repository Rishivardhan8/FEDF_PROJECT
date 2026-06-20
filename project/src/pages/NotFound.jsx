import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container">
      <div className="card">
        <h2>404 - Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="btn primary">Go Home</Link>
      </div>
    </section>
  );
}

export default NotFound;
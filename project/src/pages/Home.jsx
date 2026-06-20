import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="container">
      <div className="hero">
        <h1>Passenger Accessibility Services</h1>
        <p>
          A simple airline support system to request special assistance, track
          status, assign staff, and manage accessibility needs.
        </p>

        <div className="button-row">
          <Link to="/request" className="btn primary">Request Assistance</Link>
          <Link to="/dashboard" className="btn secondary">View Dashboard</Link>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Wheelchair Support</h3>
          <p>Request wheelchair help from airport entry to boarding.</p>
        </div>
        <div className="card">
          <h3>Visual Support</h3>
          <p>Help for passengers with visual impairment.</p>
        </div>
        <div className="card">
          <h3>Dietary Needs</h3>
          <p>Record special meal requirements before the flight.</p>
        </div>
        <div className="card">
          <h3>Track and Manage</h3>
          <p>Track request status and assign available ground staff.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
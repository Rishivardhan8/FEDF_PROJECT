import React from "react";
import { useAccessibility } from "../context/AccessibilityContext";

function Dashboard() {
  const { requests } = useAccessibility();

  const total = requests.length;
  const pending = requests.filter((r) => r.status === "Pending").length;
  const assigned = requests.filter((r) => r.status === "Assigned").length;
  const inProgress = requests.filter((r) => r.status === "In Progress").length;
  const completed = requests.filter((r) => r.status === "Completed").length;

  return (
    <section className="container">
      <h2>Dashboard</h2>

      <div className="grid">
        <div className="card"><h3>Total Requests</h3><p>{total}</p></div>
        <div className="card"><h3>Pending</h3><p>{pending}</p></div>
        <div className="card"><h3>Assigned</h3><p>{assigned}</p></div>
        <div className="card"><h3>In Progress</h3><p>{inProgress}</p></div>
        <div className="card"><h3>Completed</h3><p>{completed}</p></div>
      </div>

      <div className="card mt-20">
        <h3>Latest Requests</h3>
        {requests.slice(0, 5).map((req) => (
          <p key={req.id}>
            {req.fullName} — {req.serviceType} — {req.status}
          </p>
        ))}
        {requests.length === 0 && <p className="muted">No data yet.</p>}
      </div>
    </section>
  );
}

export default Dashboard;
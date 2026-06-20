import React from "react";
import { useNavigate } from "react-router-dom";
import { useAccessibility } from "../context/AccessibilityContext";

function History() {
  const { requests, staff } = useAccessibility();
  const navigate = useNavigate();

  return (
    <section className="container">
      <h2>Request History</h2>

      {requests.length === 0 ? (
        <p className="muted">No requests found yet.</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Name</th>
                <th>Service</th>
                <th>Status</th>
                <th>Staff</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => {
                const staffName = req.staffId
                  ? staff.find((s) => s.id === req.staffId)?.name
                  : "-";

                return (
                  <tr key={req.id}>
                    <td>{req.id}</td>
                    <td>{req.fullName}</td>
                    <td>{req.serviceType}</td>
                    <td>{req.status}</td>
                    <td>{staffName}</td>
                    <td>
                      <button
                        className="btn small"
                        onClick={() => navigate(`/status?requestId=${req.id}`)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default History;
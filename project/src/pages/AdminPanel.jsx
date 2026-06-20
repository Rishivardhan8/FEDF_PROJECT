import React, { useState } from "react";
import { useAccessibility } from "../context/AccessibilityContext";

function AdminPanel() {
  const { requests, staff, updateRequest, assignStaff } = useAccessibility();
  const [statusMap, setStatusMap] = useState({});
  const [staffMap, setStaffMap] = useState({});

  const handleUpdate = (requestId) => {
    if (statusMap[requestId]) {
      updateRequest(requestId, { status: statusMap[requestId] });
    }
    if (staffMap[requestId]) {
      assignStaff(requestId, staffMap[requestId]);
    }
  };

  return (
    <section className="container">
      <h2>Admin Panel</h2>

      {requests.length === 0 ? (
        <p className="muted">No requests available for admin management.</p>
      ) : (
        <div className="stack">
          {requests.map((req) => (
            <div className="card" key={req.id}>
              <h3>{req.fullName}</h3>
              <p><strong>Request ID:</strong> {req.id}</p>
              <p><strong>Service:</strong> {req.serviceType}</p>
              <p><strong>Current Status:</strong> {req.status}</p>

              <div className="grid-2">
                <div className="form-group">
                  <label>Change Status</label>
                  <select
                    value={statusMap[req.id] || req.status}
                    onChange={(e) =>
                      setStatusMap((prev) => ({
                        ...prev,
                        [req.id]: e.target.value,
                      }))
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Assigned">Assigned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Assign Staff</label>
                  <select
                    value={staffMap[req.id] || req.staffId || ""}
                    onChange={(e) =>
                      setStaffMap((prev) => ({
                        ...prev,
                        [req.id]: e.target.value,
                      }))
                    }
                  >
                    <option value="">Choose staff</option>
                    {staff.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button className="btn primary" onClick={() => handleUpdate(req.id)}>
                Save Changes
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminPanel;
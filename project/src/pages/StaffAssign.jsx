import React, { useState } from "react";
import { useAccessibility } from "../context/AccessibilityContext";

function StaffAssign() {
  const { requests, staff, assignStaff } = useAccessibility();
  const [requestId, setRequestId] = useState("");
  const [staffId, setStaffId] = useState("");
  const [info, setInfo] = useState("");

  const handleAssign = (e) => {
    e.preventDefault();

    if (!requestId || !staffId) {
      setInfo("Please select both request and staff.");
      return;
    }

    assignStaff(requestId, staffId);
    setInfo("Staff assigned successfully.");
  };

  return (
    <section className="container">
      <h2>Staff Assignment</h2>

      <form className="form-card" onSubmit={handleAssign}>
        <div className="form-group">
          <label>Select Request</label>
          <select value={requestId} onChange={(e) => setRequestId(e.target.value)}>
            <option value="">Choose request</option>
            {requests.map((req) => (
              <option key={req.id} value={req.id}>
                {req.id} - {req.fullName} - {req.serviceType}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Select Staff</label>
          <select value={staffId} onChange={(e) => setStaffId(e.target.value)}>
            <option value="">Choose staff</option>
            {staff.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name} ({member.role})
              </option>
            ))}
          </select>
        </div>

        <button className="btn primary" type="submit">Assign Staff</button>
      </form>

      {info && <p className="success-msg">{info}</p>}
    </section>
  );
}

export default StaffAssign;
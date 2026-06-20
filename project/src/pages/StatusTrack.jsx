import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAccessibility } from "../context/AccessibilityContext";

function StatusTrack() {
  const { requests, staff } = useAccessibility();
  const location = useLocation();

  const queryId = new URLSearchParams(location.search).get("requestId") || "";
  const [searchId, setSearchId] = useState(queryId);
  const [foundRequest, setFoundRequest] = useState(null);

  const handleSearch = () => {
    const match = requests.find((req) => req.id === searchId.trim());
    setFoundRequest(match || null);
  };

  useEffect(() => {
    if (queryId) {
      const match = requests.find((req) => req.id === queryId.trim());
      setFoundRequest(match || null);
    }
  }, [queryId, requests]);

  const staffName = foundRequest?.staffId
    ? staff.find((s) => s.id === foundRequest.staffId)?.name
    : "Not assigned yet";

  return (
    <section className="container">
      <h2>Status Tracking</h2>

      <div className="form-card">
        <div className="form-group">
          <label>Enter Request ID</label>
          <input
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="REQ-123456..."
          />
        </div>
        <button className="btn primary" onClick={handleSearch}>Track Status</button>
      </div>

      {foundRequest ? (
        <div className="card mt-20">
          <h3>{foundRequest.fullName}</h3>
          <p><strong>Request ID:</strong> {foundRequest.id}</p>
          <p><strong>Service:</strong> {foundRequest.serviceType}</p>
          <p><strong>Status:</strong> {foundRequest.status}</p>
          <p><strong>Assigned Staff:</strong> {staffName}</p>
          <p><strong>Flight:</strong> {foundRequest.flightNumber || "Not linked"}</p>
          <p><strong>Created At:</strong> {foundRequest.createdAt}</p>
        </div>
      ) : (
        <p className="muted">No request found. Enter a valid request ID.</p>
      )}
    </section>
  );
}

export default StatusTrack;
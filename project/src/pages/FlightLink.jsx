import React, { useState } from "react";
import { useAccessibility } from "../context/AccessibilityContext";

function FlightLink() {
  const { requests, updateRequest } = useAccessibility();

  const [requestId, setRequestId] = useState("");
  const [flightInfo, setFlightInfo] = useState({
    airline: "",
    flightNumber: "",
    departure: "",
    arrival: "",
    travelDate: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setFlightInfo((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLink = (e) => {
    e.preventDefault();

    if (!requestId) {
      setMsg("Please select a request.");
      return;
    }

    updateRequest(requestId, { flightInfo });
    setMsg("Flight linked successfully.");
  };

  return (
    <section className="container">
      <h2>Flight Link</h2>

      <form className="form-card" onSubmit={handleLink}>
        <div className="form-group">
          <label>Select Request</label>
          <select value={requestId} onChange={(e) => setRequestId(e.target.value)}>
            <option value="">Choose request</option>
            {requests.map((req) => (
              <option key={req.id} value={req.id}>
                {req.id} - {req.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Airline</label>
          <input name="airline" value={flightInfo.airline} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Flight Number</label>
          <input name="flightNumber" value={flightInfo.flightNumber} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Departure</label>
          <input name="departure" value={flightInfo.departure} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Arrival</label>
          <input name="arrival" value={flightInfo.arrival} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Travel Date</label>
          <input type="date" name="travelDate" value={flightInfo.travelDate} onChange={handleChange} />
        </div>

        <button className="btn primary" type="submit">Link Flight</button>
      </form>

      {msg && <p className="success-msg">{msg}</p>}
    </section>
  );
}

export default FlightLink;
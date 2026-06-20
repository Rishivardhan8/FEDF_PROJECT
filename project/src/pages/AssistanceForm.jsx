import React, { useState } from "react";
import { useAccessibility } from "../context/AccessibilityContext";
import { useNavigate } from "react-router-dom";

function AssistanceForm() {
  const { addRequest, services } = useAccessibility();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    flightNumber: "",
    pnr: "",
    serviceType: services[0],
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addRequest(formData);

    alert("Request Submitted Successfully!");

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      flightNumber: "",
      pnr: "",
      serviceType: services[0],
      notes: "",
    });

    navigate("/history");
  };

  return (
    <div className="container">
      <h2>Passenger Accessibility Request</h2>

      <form onSubmit={handleSubmit} className="form-card">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="flightNumber"
          placeholder="Flight Number"
          value={formData.flightNumber}
          onChange={handleChange}
          required
        />

    

        <select
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
        >
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>

        <textarea
          name="notes"
          placeholder="Additional Notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit" className="btn primary">
          Submit Request
        </button>
      </form>
    </div>
  );
}

export default AssistanceForm;
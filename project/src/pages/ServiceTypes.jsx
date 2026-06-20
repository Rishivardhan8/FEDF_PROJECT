
import React from "react";
import { useAccessibility } from "../context/AccessibilityContext";

const descriptions = {
  "Wheelchair Assistance":
    "Provides wheelchair support from airport entry through boarding and arrival.",

  "Visual Assistance":
    "Offers guided navigation and assistance for passengers with visual impairments.",

  "Hearing Assistance":
    "Provides communication support and boarding guidance for passengers with hearing impairments.",

  "Dietary Assistance":
    "Allows passengers to request meals that meet medical, religious, or dietary requirements.",

  "Priority Boarding":
    "Enables eligible passengers to board early for a more comfortable travel experience.",

  "Medical Assistance":
    "Provides special arrangements for passengers with temporary or permanent medical conditions.",

  "Elderly Passenger Support":
    "Offers additional care and mobility assistance for senior citizens throughout their journey.",

  "Pregnant Passenger Assistance":
    "Provides extra assistance and priority services for expecting mothers during airport procedures.",

  "Mobility Aid Support":
    "Supports passengers traveling with crutches, walkers, or other mobility devices.",

  "Meet and Assist":
    "Dedicated airport representatives welcome and guide passengers through airport processes.",

  "Airport Escort":
    "Personal escort service through check-in, security screening, and boarding gates.",

  "Special Seating Request":
    "Allows passengers to request seating arrangements based on accessibility needs.",

  "Service Animal Assistance":
    "Facilitates smooth travel for passengers accompanied by certified service animals.",

  "Oxygen Support":
    "Coordinates approved onboard oxygen assistance according to airline regulations.",

  "Baggage Assistance":
    "Provides help with carrying and transporting baggage inside airport terminals.",
};

function ServiceTypes() {
  const { services } = useAccessibility();

  return (
    <section className="container">
      <h2 className="section-title">
        Accessibility Services
      </h2>

      <p className="muted" style={{ marginBottom: "24px" }}>
        Explore the accessibility services available to make your journey
        safe, comfortable, and convenient.
      </p>

      <div className="grid">
        {services.map((service) => (
          <div className="card" key={service}>
            <h3>{service}</h3>

            <p>
              {descriptions[service] ||
                "Specialized assistance is available for this service upon request."}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServiceTypes;


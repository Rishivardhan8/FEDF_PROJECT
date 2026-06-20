
import React, { useState } from "react";

const faqData = [
  {
    q: "How do I request wheelchair assistance?",
    a: "Log in as a passenger, open the Request Assistance page, select Wheelchair Assistance, fill in your details, and submit the request.",
  },
  {
    q: "Can I track my assistance request?",
    a: "Yes. Visit the Status Tracking page after logging in to view the current progress of your request.",
  },
  {
    q: "What accessibility services are available?",
    a: "Passengers can request wheelchair support, visual assistance, dietary accommodations, hearing assistance, medical support, and priority boarding.",
  },
  {
    q: "Who assigns ground staff?",
    a: "Ground staff assignments are managed by administrators through the Admin Dashboard.",
  },
  {
    q: "Can I modify my flight details later?",
    a: "Yes. Flight information can be updated through the Flight Link section before your travel date.",
  },
  {
    q: "Do I need to submit a request for every flight?",
    a: "Yes. Each flight should have its own accessibility request to ensure proper arrangements.",
  },
  {
    q: "Is there a charge for accessibility services?",
    a: "No. Accessibility services are provided without additional charges to eligible passengers.",
  },
  {
    q: "How early should I submit my request?",
    a: "It is recommended to submit your request at least 24 to 48 hours before departure.",
  },
  {
    q: "Can I cancel my assistance request?",
    a: "Yes. You may cancel or update your request before it is marked as completed.",
  },
  {
    q: "What happens after I submit a request?",
    a: "Your request is reviewed, assigned to ground staff, and its status is updated until completion.",
  },
  {
    q: "Can family members request assistance on my behalf?",
    a: "Yes. A family member or guardian may submit accessibility requests for a passenger.",
  },
  {
    q: "How do I know if staff has been assigned?",
    a: "The Status Tracking page will display when a ground staff member has been assigned.",
  },
  {
    q: "Can I request multiple services together?",
    a: "Yes. You can request combinations such as wheelchair support and dietary assistance in a single submission.",
  },
  {
    q: "What if I entered incorrect information?",
    a: "You can edit your request before processing or contact the administrator for assistance.",
  },
  {
    q: "Can administrators view all requests?",
    a: "Yes. Administrators have access to all submitted requests, staff assignments, and system records.",
  },
  {
    q: "Can ground staff update request statuses?",
    a: "Yes. Assigned ground staff can mark requests as Assigned, In Progress, or Completed.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="container">
      <h2 className="section-title">
        Frequently Asked Questions
      </h2>

      <div className="faq-list">
        {faqData.map((item, index) => (
          <div key={index} className="card faq-item">
            <button
              className="faq-question"
              onClick={() =>
                setOpenIndex(openIndex === index ? -1 : index)
              }
            >
              {item.q}
            </button>

            {openIndex === index && (
              <p className="faq-answer">
                {item.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;


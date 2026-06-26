import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import "./ContactFAQ.css";

function ContactFAQ() {
  const faqs = [
    {
      question: "How can I book a room?",
      answer:
        "You can book directly through our website, contact our reservations team, or call our front desk.",
    },
    {
      question: "Do you offer airport pickup?",
      answer:
        "Yes, Grand Palace provides airport pickup and drop services upon request.",
    },
    {
      question: "Can I cancel my booking?",
      answer:
        "Yes, cancellations are available according to our booking and cancellation policy.",
    },
  ];

  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="contact-faq">
      <div className="faq-header">
        
        <h2>Frequently Asked Questions</h2>
        <div className="faq-divider"></div>
      </div>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div
            className={`faq-item ${
              active === index ? "active" : ""
            }`}
            key={index}
          >
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>

              {active === index ? (
                <FaMinus />
              ) : (
                <FaPlus />
              )}
            </button>

            {active === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ContactFAQ;
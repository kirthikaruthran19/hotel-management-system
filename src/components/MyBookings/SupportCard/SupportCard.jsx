import "./SupportCard.css";

import {
  FaHeadset,
  FaPhoneAlt,
  FaEnvelope,
  FaComments,
} from "react-icons/fa";

function SupportCard() {
  return (
    <aside className="booking-support-card">

      <div className="booking-support-header">
        <FaHeadset />

        <div>
          <h3 className="booking-support-title">
            Need Help?
          </h3>

          <p className="booking-support-subtitle">
            Our support team is here to assist you 24/7.
          </p>
        </div>
      </div>

      <div className="booking-support-options">

        <button className="booking-support-btn">
          <FaPhoneAlt />
          Call Support
        </button>

        <button className="booking-support-btn">
          <FaEnvelope />
          Email Support
        </button>

        <button className="booking-support-btn">
          <FaComments />
          Live Chat
        </button>

      </div>

    </aside>
  );
}

export default SupportCard;
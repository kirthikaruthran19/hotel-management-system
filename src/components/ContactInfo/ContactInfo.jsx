import "./ContactInfo.css";
import contactBg from "../../assets/images/contact-bg.jpg";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function ContactInfo() {
  return (
    <section
      className="hotel-contact-info-section"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.72), rgba(0,0,0,.72)), url(${contactBg})`,
      }}
    >
      <div className="hotel-contact-header">
        <span className="hotel-contact-subtitle">
          WE ARE HERE
        </span>

        <h2 className="hotel-contact-title">
          Contact Information
        </h2>

        <div className="hotel-contact-divider"></div>
      </div>

      <div className="hotel-contact-grid">

        {/* Address */}

        <div className="hotel-contact-card">
          <div className="hotel-contact-icon-wrapper">
            <FaMapMarkerAlt className="hotel-contact-icon" />
          </div>

          <div className="hotel-contact-content">
            <h3 className="hotel-contact-card-title">
              Address
            </h3>

            <p className="hotel-contact-text">
              Grand Palace Hotel,
              <br />
              123 Mount Road,
              <br />
              Chennai, Tamil Nadu 600002
            </p>
          </div>
        </div>

        {/* Phone */}

        <div className="hotel-contact-card">
          <div className="hotel-contact-icon-wrapper">
            <FaPhoneAlt className="hotel-contact-icon" />
          </div>

          <div className="hotel-contact-content">
            <h3 className="hotel-contact-card-title">
              Phone
            </h3>

            <p className="hotel-contact-text">
              +91 9876543210
            </p>

            <p className="hotel-contact-text">
              +91 9876543211
            </p>
          </div>
        </div>

        {/* Email */}

        <div className="hotel-contact-card">
          <div className="hotel-contact-icon-wrapper">
            <FaEnvelope className="hotel-contact-icon" />
          </div>

          <div className="hotel-contact-content">
            <h3 className="hotel-contact-card-title">
              Email
            </h3>

            <p className="hotel-contact-text">
              info@grandpalace.com
            </p>

            <p className="hotel-contact-text">
              support@grandpalace.com
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default ContactInfo;
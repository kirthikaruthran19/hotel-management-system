import "./ContactInfo.css";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function ContactInfo() {
  const info = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Address",
      details: [
        "123 Mount Road,",
        "Chennai, Tamil Nadu",
        "600002, India",
      ],
    },
    {
      icon: <FaPhoneAlt />,
      title: "Phone",
      details: [
        "+91 98765 43210",
        "+91 44 1234 5678",
      ],
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      details: [
        "info@grandpalace.com",
        "reservations@grandpalace.com",
      ],
    },
    {
      icon: <FaClock />,
      title: "Working Hours",
      details: [
        "24 Hours / 7 Days",
        "We are always open",
        "for you",
      ],
    },
  ];

  return (
    <section className="contact-info">
      <div className="contact-info-grid">
        {info.map((item, index) => (
          <div className="contact-card" key={index}>
            <div className="contact-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <div className="contact-divider"></div>

            {item.details.map((detail, i) => (
              <p key={i}>{detail}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ContactInfo;
import "./WhyBookWithUs.css";
import {
  FaShieldAlt,
  FaTags,
  FaHeadset,
  FaUndoAlt,
  FaCalendarCheck,
  FaGift,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Secure Booking",
    description: "Your data is safe with us",
  },
  {
    icon: <FaTags />,
    title: "Best Price Guarantee",
    description: "Get the best price always",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    description: "We are here to help",
  },
  {
    icon: <FaUndoAlt />,
    title: "Free Cancellation",
    description: "Easy & Flexible",
  },
  {
    icon: <FaCalendarCheck />,
    title: "Instant Confirmation",
    description: "Book & relax instantly",
  },
  {
    icon: <FaGift />,
    title: "Exclusive Offers",
    description: "Special deals for members",
  },
];

function WhyBookWithUs() {
  return (
    <section className="wbx-section">
      <div className="wbx-container">

        <h2 className="wbx-title">
          WHY BOOK WITH US
        </h2>

        <div className="wbx-divider">
          <span></span>
          ◆
          <span></span>
        </div>

        <div className="wbx-grid">
          {features.map((item, index) => (
            <div key={index} className="wbx-card">

              <div className="wbx-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyBookWithUs;
import "./Amenities.css";

import {
  FaSwimmingPool,
  FaUtensils,
  FaSpa,
  FaDumbbell,
  FaWifi,
  FaConciergeBell,
} from "react-icons/fa";

const facilities = [
  {
    icon: <FaSwimmingPool />,
    title: "Swimming Pool",
    desc: "Relax and unwind",
  },
  {
    icon: <FaSpa />,
    title: "Spa & Wellness",
    desc: "Rejuvenate your soul",
  },
  {
    icon: <FaDumbbell />,
    title: "Fitness Center",
    desc: "Stay fit on the go",
  },
  {
    icon: <FaConciergeBell />,
    title: "24/7 Room Service",
    desc: "We are here for you",
  },
  {
    icon: <FaUtensils />,
    title: "Fine Dining",
    desc: "Delicious cuisine",
  },
  {
    icon: <FaWifi />,
    title: "Free Wi-Fi",
    desc: "Stay connected",
  },
];

function Amenities() {
  return (
    <section className="hotel-amenities-section">
      <div className="hotel-amenities-header">
        <span className="hotel-amenities-subtitle">
          EXPERIENCE COMFORT
        </span>

        <h2 className="hotel-amenities-title">
          Hotel Facilities
        </h2>

        <div className="hotel-amenities-divider"></div>
      </div>

      <div className="hotel-facilities-grid">
        {facilities.map((item, index) => (
          <div className="hotel-facility-card" key={index}>
            <div className="hotel-facility-icon">
              {item.icon}
            </div>

            <h3 className="hotel-facility-title">
              {item.title}
            </h3>

            <p className="hotel-facility-description">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Amenities;
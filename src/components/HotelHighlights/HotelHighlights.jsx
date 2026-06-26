import "./HotelHighlights.css";

import {
  FaStar,
  FaWifi,
  FaCar,
  FaConciergeBell,
} from "react-icons/fa";

import { MdRestaurant } from "react-icons/md";

import { GiPoolDive } from "react-icons/gi";

function HotelHighlights() {
  const highlights = [
    {
      icon: <FaStar />,
      title: "4.9 Rating",
      subtitle: "1,250+ Reviews",
      gold: true,
    },

    {
      icon: <GiPoolDive />,
      title: "Swimming Pool",
      subtitle: "Infinity Pool",
    },

    {
      icon: <MdRestaurant />,
      title: "Fine Dining",
      subtitle: "Multi-cuisine",
      gold: true,
    },

    {
      icon: <FaWifi />,
      title: "Free WiFi",
      subtitle: "High Speed",
    },

    {
      icon: <FaCar />,
      title: "Free Parking",
      subtitle: "Valet Parking",
      gold: true,
    },

    {
      icon: <FaConciergeBell />,
      title: "24/7 Room Service",
      subtitle: "Always at your service",
      gold: true,
    },
  ];

  return (
    <section className="hotel-highlights">
      <div className="highlights-container">

        <h2 className="section-title">
          1. HOTEL HIGHLIGHTS
        </h2>

        <div className="highlights-grid">
          {highlights.map((item, index) => (
            <div
              className="highlight-card"
              key={index}
            >
              <div
                className={`highlight-icon ${
                  item.gold ? "gold" : "navy"
                }`}
              >
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.subtitle}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HotelHighlights;
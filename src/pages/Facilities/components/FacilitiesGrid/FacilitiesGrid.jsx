import "./FacilitiesGrid.css";

import {
  FaSwimmingPool,
  FaSpa,
  FaUtensils,
  FaDumbbell,
  FaUsers,
  FaCar,
  FaWifi,
  FaParking,
} from "react-icons/fa";

import poolImg from "../../../../assets/images/facilities/pool.jpg";
import spaImg from "../../../../assets/images/facilities/spa.jpg";
import diningImg from "../../../../assets/images/facilities/dining.jpg";
import gymImg from "../../../../assets/images/facilities/gym.jpg";
import conferenceImg from "../../../../assets/images/facilities/conference.jpg";
import transferImg from "../../../../assets/images/facilities/transfer.jpg";
import wifiImg from "../../../../assets/images/facilities/wifi.jpg";
import parkingImg from "../../../../assets/images/facilities/parking.jpg";

function FacilitiesGrid() {
  const facilities = [
    {
      image: poolImg,
      icon: <FaSwimmingPool />,
      title: "Swimming Pool",
      desc: "Unwind in our luxurious pool with a serene ambiance and refreshing vibes.",
    },
    {
      image: spaImg,
      icon: <FaSpa />,
      title: "Spa & Wellness",
      desc: "Rejuvenate your body and mind with our signature spa and wellness therapies.",
    },
    {
      image: diningImg,
      icon: <FaUtensils />,
      title: "Fine Dining",
      desc: "Savor exquisite cuisines crafted by our world-class chefs.",
    },
    {
      image: gymImg,
      icon: <FaDumbbell />,
      title: "Fitness Center",
      desc: "Stay fit with state-of-the-art equipment and personalized training.",
    },
    {
      image: conferenceImg,
      icon: <FaUsers />,
      title: "Conference Hall",
      desc: "Host successful events in our modern conference spaces.",
    },
    {
      image: transferImg,
      icon: <FaCar />,
      title: "Airport Transfer",
      desc: "Enjoy seamless and comfortable airport transportation.",
    },
    {
      image: wifiImg,
      icon: <FaWifi />,
      title: "Free WiFi",
      desc: "Stay connected with complimentary high-speed internet.",
    },
    {
      image: parkingImg,
      icon: <FaParking />,
      title: "Parking",
      desc: "Secure and spacious parking facilities available 24/7.",
    },
  ];

  return (
    <section className="gpg-section">

      <div className="gpg-heading">
        <span className="gpg-subtitle">OUR FACILITIES</span>

        <h2 className="gpg-title">
          Everything You Need,
          <br />
          <span className="gpg-highlight">
            All in One Place
          </span>
        </h2>
      </div>

      <div className="gpg-grid">

        {facilities.map((facility, index) => (
          <div className="gpg-card" key={index}>

            <div className="gpg-image">
              <img
                src={facility.image}
                alt={facility.title}
              />
            </div>

            <div className="gpg-icon">
              {facility.icon}
            </div>

            <div className="gpg-content">
              <h3 className="gpg-card-title">
                {facility.title}
              </h3>

              <p className="gpg-description">
                {facility.desc}
              </p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FacilitiesGrid;
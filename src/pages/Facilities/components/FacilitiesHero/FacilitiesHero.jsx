import "./FacilitiesHero.css";
import { Link } from "react-router-dom";
import {
  FaHotel,
  FaUsers,
  FaStar,
  FaHeadset,
} from "react-icons/fa";

import heroImage from "../../../../assets/images/facilities/facilities-hero.jpg";

function FacilitiesHero() {
  return (
    <section
      className="facilities-hero"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="facilities-overlay">

        <div className="facilities-content">

          <span className="facilities-badge">
            OUR FACILITIES
          </span>

          <h1>
            World-Class Facilities
            <br />
            <span>For a Perfect Stay</span>
          </h1>

          <p>
            Discover a wide range of premium amenities and services
            designed to make your stay truly unforgettable.
          </p>

          <div className="facilities-buttons">

            <Link
              to="/booking"
              className="hero-btn primary-btn"
            >
              Book Your Stay →
            </Link>

            <Link
              to="/rooms"
              className="hero-btn secondary-btn"
            >
              Explore Rooms →
            </Link>

          </div>

        </div>

        {/* STATS BAR */}

        <div className="facilities-stats">

          <div className="stat-card">
            <FaHotel />
            <div>
              <h3>500+</h3>
              <p>Rooms</p>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-card">
            <FaUsers />
            <div>
              <h3>10K+</h3>
              <p>Guests</p>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-card">
            <FaStar />
            <div>
              <h3>4.9★</h3>
              <p>Rating</p>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-card">
            <FaHeadset />
            <div>
              <h3>24/7</h3>
              <p>Guest Support</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default FacilitiesHero;
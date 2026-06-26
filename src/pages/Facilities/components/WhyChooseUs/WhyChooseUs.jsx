import "./WhyChooseUs.css";

import {
  FaAward,
  FaMapMarkerAlt,
  FaStar,
  FaShieldAlt
} from "react-icons/fa";

function WhyChooseUs() {
  return (
    <section className="why-choose-us">

      <div className="why-overlay">

        <div className="why-left">

          <span className="why-badge">
            WHY CHOOSE US
          </span>

          <h2>
            More Than Just a Stay,
            <br />
            It's an Experience
          </h2>

          <p>
            We go beyond hospitality to create moments
            you'll cherish forever.
          </p>

        </div>

        <div className="why-right">

          <div className="feature-card">
            <FaAward />
            <div>
              <h3>Premium Amenities</h3>
              <p>
                World-class facilities for your comfort
                and convenience.
              </p>
            </div>
          </div>

          <div className="feature-card">
            <FaMapMarkerAlt />
            <div>
              <h3>Prime Location</h3>
              <p>
                Centrally located for easy access to key destinations.
              </p>
            </div>
          </div>

          <div className="feature-card">
            <FaStar />
            <div>
              <h3>Exceptional Service</h3>
              <p>
                Our dedicated team ensures a seamless and memorable stay.
              </p>
            </div>
          </div>

          <div className="feature-card">
            <FaShieldAlt />
            <div>
              <h3>Safety & Security</h3>
              <p>
                24/7 security and guest safety are our top priorities.
              </p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;
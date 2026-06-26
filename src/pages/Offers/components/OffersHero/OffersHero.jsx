import "./OffersHero.css";
import heroImage from "../../../../assets/images/offers/offers-hero.jpg";
import { useNavigate } from "react-router-dom";
function OffersHero() {
  const navigate = useNavigate();
  return (
    <section
      className="offers-hero"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="offers-hero-overlay">
        <div className="offers-hero-content">
          <p className="offers-hero-brand">GRAND PALACE</p>

          <h1 className="offers-hero-title">
            EXCLUSIVE <span>OFFERS</span>
          </h1>

          <div className="offers-hero-divider"></div>

          <p className="offers-hero-subtitle">
            Luxury Experiences Await You
          </p>

          <p className="offers-hero-description">
            Up To <span>30% OFF</span> On Premium Rooms
          </p>

          <button
            className="offers-hero-btn"
            onClick={() => navigate("/booking")}
          >
            BOOK NOW <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default OffersHero;
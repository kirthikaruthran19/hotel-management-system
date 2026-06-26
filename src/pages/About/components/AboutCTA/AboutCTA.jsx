import "./AboutCTA.css";
import aboutCTA from "../../../../assets/images/about/about-cta.jpg";

function AboutCTA() {
  return (
    <section
      className="about-cta-section"
      style={{
        backgroundImage: `url(${aboutCTA})`,
      }}
    >
      <div className="about-cta-overlay">

        <h2 className="about-cta-title">
          READY TO EXPERIENCE LUXURY?
        </h2>

        <p className="about-cta-description">
          Book your stay & enjoy world-class hospitality.
        </p>

        <button className="about-cta-button">
          BOOK NOW →
        </button>

      </div>
    </section>
  );
}

export default AboutCTA;
import "./AboutHero.css";
import aboutHero from "../../../../assets/images/about/about-hero.jpg";

function AboutHero() {
  return (
    <section
      className="about-hero-section"
      style={{ backgroundImage: `url(${aboutHero})` }}
    >
      <div className="about-hero-overlay">
        <div className="about-hero-content">
          <h1 className="about-hero-title">ABOUT US</h1>

          <p className="about-hero-subtitle">
            Experience Luxury & Hospitality Since 1998
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
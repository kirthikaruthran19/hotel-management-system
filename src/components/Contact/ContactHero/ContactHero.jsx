import "./ContactHero.css";
import heroImage from "../../../assets/images/contact/contact-hero.jpg";

function ContactHero() {
  return (
    <section
      className="contact-hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="contact-hero-overlay">
        <div className="contact-hero-content">
          <h1>CONTACT US</h1>

          <p>
            We're Here To Make Your Stay Exceptional
          </p>

          <div className="contact-breadcrumb">
            <span>Home</span>
            <span>/</span>
            <span className="active">Contact</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactHero;
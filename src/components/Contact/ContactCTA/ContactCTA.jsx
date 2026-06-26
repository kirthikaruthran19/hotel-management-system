import "./ContactCTA.css";
import ctaImage from "../../../assets/images/contact/contact-cta.jpg";

function ContactCTA() {
  return (
    <section className="contact-cta">
      <div
        className="contact-cta-banner"
        style={{
          backgroundImage: `url(${ctaImage})`,
        }}
      >
        <div className="contact-cta-overlay">

          <h2>
            Ready For A Luxurious Stay?
          </h2>

          <p>
            Book Your Room Today
          </p>

          <button>
            RESERVE NOW →
          </button>

        </div>
      </div>
    </section>
  );
}

export default ContactCTA;
import "./ContactMap.css";
import mapImage from "../../../assets/images/contact/grand-palace-map.jpg";

function ContactMap() {
  return (
    <section className="contact-map-section">
      <div className="contact-map-container">
        <img
          src={mapImage}
          alt="Grand Palace Hotel Location"
          className="contact-map-image"
        />
      </div>
    </section>
  );
}

export default ContactMap;
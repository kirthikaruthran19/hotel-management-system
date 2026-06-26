import "./BookingHero.css";
import bookingBanner from "../../assets/images/booking/booking-banner.jpg";

function BookingHero() {
  return (
    <section
      className="booking-hero"
      style={{
        backgroundImage: `url(${bookingBanner})`,
      }}
    >
      <div className="booking-hero-overlay">
        <div className="booking-hero-content">
          <span className="booking-badge">
            Luxury Hotel Experience
          </span>

          <h1>BOOK YOUR STAY</h1>

          <p>
            Luxury Redefined. Comfort Guaranteed.
            Experience world-class hospitality,
            elegant rooms, and unforgettable moments.
          </p>
        </div>
      </div>
    </section>
  );
}

export default BookingHero;
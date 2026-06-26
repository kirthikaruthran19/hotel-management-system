import "./BookingHero.css";

function BookingHero() {
  return (
    <section className="booking-hero">
      <div className="booking-hero-overlay">
        <div className="booking-hero-container">
          <div className="booking-hero-content">
            <h1 className="booking-hero-title">
              My Bookings
            </h1>

            <p className="booking-hero-breadcrumb">
              Home <span>›</span> My Bookings
            </p>
          </div>

          <div className="booking-hero-user">
            <p className="booking-hero-welcome">
              Welcome Back,
            </p>

            <h3 className="booking-hero-name">
              Kirthika 👋
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingHero;
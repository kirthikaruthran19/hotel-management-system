import "./BookingNavigation.css";
import { useNavigate } from "react-router-dom";
import { FaSuitcaseRolling, FaArrowRight } from "react-icons/fa";

function BookingNavigation() {
  const navigate = useNavigate();

  return (
    <section className="lux-booking-nav">

      <div className="lux-booking-nav-card">

        <div className="lux-booking-content">

          <div className="lux-booking-icon">
            <FaSuitcaseRolling />
          </div>

          <h2>Manage Your Reservations</h2>

          <p>
            View booking details, download invoices,
            track reservation status and manage your stay.
          </p>

          <button
            className="lux-booking-btn"
            onClick={() => navigate("/my-bookings")}
          >
            <span>My Bookings</span>
            <FaArrowRight />
          </button>

        </div>

      </div>

    </section>
  );
}

export default BookingNavigation;
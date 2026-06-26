import "./EmptyBookings.css";

import { FaCalendarTimes } from "react-icons/fa";

function EmptyBookings() {
  return (
    <section className="booking-empty-section">

      <div className="booking-empty-card">

        <div className="booking-empty-icon">
          <FaCalendarTimes />
        </div>

        <h2 className="booking-empty-title">
          No Bookings Found
        </h2>

        <p className="booking-empty-text">
          You don't have any hotel reservations yet.
          Start planning your next luxury stay with Grand Palace.
        </p>

        <button className="booking-empty-btn">
          Explore Rooms
        </button>

      </div>

    </section>
  );
}

export default EmptyBookings;
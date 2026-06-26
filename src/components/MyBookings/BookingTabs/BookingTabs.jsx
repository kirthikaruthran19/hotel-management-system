
import "./BookingTabs.css";

function BookingTabs({
  filter,
  setFilter,
}) {
  return (
    <section className="booking-tabs">

  <button
    className={`booking-tab-btn ${
      filter === "All Bookings" ? "booking-tab-active" : ""
    }`}
    onClick={() => setFilter("All Bookings")}
  >
    All Bookings
  </button>

  <button
    className={`booking-tab-btn ${
      filter === "Upcoming" ? "booking-tab-active" : ""
    }`}
    onClick={() => setFilter("Upcoming")}
  >
    Upcoming
  </button>

  <button
    className={`booking-tab-btn ${
      filter === "Completed" ? "booking-tab-active" : ""
    }`}
    onClick={() => setFilter("Completed")}
  >
    Completed
  </button>

  <button
    className={`booking-tab-btn ${
      filter === "Cancelled" ? "booking-tab-active" : ""
    }`}
    onClick={() => setFilter("Cancelled")}
  >
    Cancelled
  </button>

</section>
  );
}

export default BookingTabs;
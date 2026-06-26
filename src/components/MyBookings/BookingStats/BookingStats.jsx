import "./BookingStats.css";
import {
  FaCalendarCheck,
  FaCheckCircle,
  FaTimesCircle,
  FaWallet,
} from "react-icons/fa";

function BookingStats({ bookings }) {
  const totalBookings = bookings.length;

const upcoming = bookings.filter(
  (booking) => booking.status === "Upcoming"
).length;

const completed = bookings.filter(
  (booking) => booking.status === "Completed"
).length;

const cancelled = bookings.filter(
  (booking) => booking.status === "Cancelled"
).length;

const totalSpent = bookings.reduce((total, booking) => {
  return (
    total +
    Number(
      booking.amount.replace(/[₹,]/g, "")
    )
  );
}, 0);
  return (
    <section className="booking-stats">
      <div className="booking-stat-card">
        <FaCalendarCheck />
       <h3>{totalBookings}</h3>
        <p>Total Bookings</p>
      </div>

      <div className="booking-stat-card">
        <FaCalendarCheck />
        <h3>{upcoming}</h3>
        <p>Upcoming</p>
      </div>

      <div className="booking-stat-card">
        <FaCheckCircle />
      <h3>{completed}</h3>
        <p>Completed</p>
      </div>

      <div className="booking-stat-card">
        <FaTimesCircle />
       <h3>{cancelled}</h3>
        <p>Cancelled</p>
      </div>

      <div className="booking-stat-card">
        <FaWallet />
        <h3>₹{totalSpent.toLocaleString()}</h3>
        <p>Total Spent</p>
      </div>
    </section>
  );
}

export default BookingStats;
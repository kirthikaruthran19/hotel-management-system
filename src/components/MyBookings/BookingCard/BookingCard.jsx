import "./BookingCard.css";

import {
  FaCalendarAlt,
  FaUsers,
  FaEye,
  FaDownload,
  FaEdit,
  FaTimes,
  FaRedo,
  FaStar,
} from "react-icons/fa";

function BookingCard({
  booking,
  onCancel,
  onModify,
  onView,
}) {
  return (
    <article className="booking-card">

      <div className="booking-card-header">

        <div>
          <span
            className={`booking-card-status booking-status-${booking.status.toLowerCase()}`}
          >
            {booking.status}
          </span>

          <h3 className="booking-card-room-name">
            {booking.roomName}
          </h3>

          <p className="booking-card-id">
            Booking ID: {booking.id}
          </p>
        </div>

      </div>

      <div className="booking-card-details">

        <div className="booking-card-info">
          <FaCalendarAlt />
          <div>
            <span>Check-In</span>
            <strong>{booking.checkIn}</strong>
          </div>
        </div>

        <div className="booking-card-info">
          <FaCalendarAlt />
          <div>
            <span>Check-Out</span>
            <strong>{booking.checkOut}</strong>
          </div>
        </div>

        <div className="booking-card-info">
          <FaUsers />
          <div>
            <span>Guests</span>
            <strong>{booking.guests}</strong>
          </div>
        </div>

        <div className="booking-card-info">
          <div>
            <span>Amount</span>
            <strong>{booking.amount}</strong>
          </div>
        </div>

      </div>

      <div className="booking-card-actions">

        <button
          className="booking-view-btn"
          onClick={() => onView(booking.id)}
        >
          <FaEye />
          View Details
        </button>

        <button className="booking-download-btn">
          <FaDownload />
          Invoice
        </button>

        {booking.status === "Upcoming" && (
          <>
            <button
              className="booking-modify-btn"
              onClick={() => onModify(booking.id)}
            >
              <FaEdit />
              Modify
            </button>

            <button
              className="booking-cancel-btn"
              onClick={() => onCancel(booking.id)}
            >
              <FaTimes />
              Cancel
            </button>
          </>
        )}

        {booking.status === "Completed" && (
          <>
            <button className="booking-book-again-btn">
              <FaRedo />
              Book Again
            </button>

            <button className="booking-review-btn">
              <FaStar />
              Review
            </button>
          </>
        )}

        {booking.status === "Cancelled" && (
          <button className="booking-book-again-btn">
            <FaRedo />
            Book Again
          </button>
        )}

      </div>

    </article>
  );
}

export default BookingCard;
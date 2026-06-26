import "./SuccessModal.css";
import {
  FaCheckCircle,
  FaCalendarAlt,
  FaUsers,
  FaCreditCard,
  FaDownload,
  FaEye,
  FaTimes,
} from "react-icons/fa";

function SuccessModal({
  isOpen,
  onClose,
  bookingData,
  onViewBooking,
  onDownloadInvoice,
}) {
  if (!isOpen) return null;

  return (
    <div className="success-modal-overlay">
      <div className="success-modal">

        <button
          className="success-close-btn"
          onClick={onClose}
        >
          <FaTimes />
        </button>

        <div className="success-icon">
          <FaCheckCircle />
        </div>

        <h2>Booking Confirmed!</h2>

        <p className="success-message">
          Thank you for choosing Grand Palace Luxury Hotel.
        </p>

        <div className="success-booking-card">

          <div className="booking-top-row">

            <div>
              <span>Booking ID</span>
              <h4>{bookingData.bookingId}</h4>
            </div>

            <div>
              <span>Transaction ID</span>
              <h4>{bookingData.transactionId}</h4>
            </div>

          </div>

          <div className="booking-info-row">
            <FaCalendarAlt />
            <span>Check-In</span>
            <strong>{bookingData.checkIn}</strong>
          </div>

          <div className="booking-info-row">
            <FaCalendarAlt />
            <span>Check-Out</span>
            <strong>{bookingData.checkOut}</strong>
          </div>

          <div className="booking-info-row">
            <FaUsers />
            <span>Guests</span>
            <strong>{bookingData.guests}</strong>
          </div>

          <div className="booking-info-row">
            <FaCreditCard />
            <span>Payment Status</span>
            <strong className="paid">
              {bookingData.paymentStatus}
            </strong>
          </div>

        </div>

        <p className="success-footer-text">
          Your booking has been confirmed successfully.
        </p>

        <div className="success-actions">

          <button
            className="view-booking-btn"
            onClick={onViewBooking}
          >
            <FaEye />
            View My Booking
          </button>

          <button
            className="download-invoice-btn"
            onClick={onDownloadInvoice}
          >
            <FaDownload />
            Download Invoice
          </button>

        </div>

      </div>
    </div>
  );
}

export default SuccessModal;
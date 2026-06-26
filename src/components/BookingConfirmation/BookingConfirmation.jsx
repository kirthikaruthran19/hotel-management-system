import "./BookingConfirmation.css";
import { FaCheckCircle } from "react-icons/fa";

function BookingConfirmation() {
  return (
    <section className="bc-section">
      <div className="bc-container">

        <h3 className="bc-title">
          11. BOOKING CONFIRMATION
        </h3>

        <div className="bc-header">
          <FaCheckCircle className="bc-check-icon" />

          <div>
            <h2>Booking Confirmed!</h2>
            <p>
              Thank you for choosing Grand Palace Luxury Hotel.
            </p>
          </div>
        </div>

        <div className="bc-grid">

          <div className="bc-card">
            <span>Booking ID</span>
            <h4>HOTEL-20260624-1234</h4>
          </div>

          <div className="bc-card">
            <span>Transaction ID</span>
            <h4>TXN-987654321</h4>
          </div>

          <div className="bc-card">
            <span>Payment Status</span>
            <h4>Paid (UPI)</h4>
          </div>

          <div className="bc-card">
            <span>Estimated Check-In Time</span>
            <h4>25 May 2025, 2:00 PM</h4>
          </div>

        </div>

      </div>
    </section>
  );
}

export default BookingConfirmation;
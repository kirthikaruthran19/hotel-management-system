import "./AvailabilityCheck.css";
import {
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

function AvailabilityCheck({
  room,
  bookingData,
  setBookingData,
  availabilityStatus,
  setAvailabilityStatus,
}) {
  const today = new Date().toISOString().split("T")[0];
  return (
    <section className="booking-availability-section">

      <div className="booking-availability-container">

        <h2 className="booking-availability-title">
          2. REAL-TIME AVAILABILITY
        </h2>

        <div className="booking-availability-form">

          {/* Check In */}

          <div className="booking-availability-field">

            <label className="booking-availability-label">
              Check-In
            </label>

            <div className="booking-availability-input-box">

              <input
                type="date"
                min={today}
                className="booking-availability-input"
                value={bookingData.checkIn}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    checkIn: e.target.value,
                  })
                }
              />
              <FaCalendarAlt />

            </div>

          </div>

          {/* Check Out */}

          <div className="booking-availability-field">

            <label className="booking-availability-label">
              Check-Out
            </label>

            <div className="booking-availability-input-box">

              <input
                type="date"
                min={bookingData.checkIn || today}
                className="booking-availability-input"
                value={bookingData.checkOut}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    checkOut: e.target.value,
                  })
                }
              />

              <FaCalendarAlt />

            </div>

          </div>

          {/* Guests */}

          <div className="booking-availability-field">

            <label className="booking-availability-label">
              Guests
            </label>

            <select
              className="booking-availability-select"
              value={bookingData.guests}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  guests: Number(e.target.value),
                })
              }
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
              <option value={5}>5 Guests</option>
            </select>

          </div>

          {/* Button */}

          <button
            className="booking-availability-button"
            onClick={() => {

              if (!bookingData.checkIn || !bookingData.checkOut) {
                alert("Please select Check-In and Check-Out dates.");
                return;
              }

              const today = new Date();
              today.setHours(0, 0, 0, 0);

              const checkIn = new Date(bookingData.checkIn);
              const checkOut = new Date(bookingData.checkOut);

              if (checkIn < today) {
                alert("Past dates are not allowed.");
                return;
              }

              if (checkOut <= checkIn) {
                alert("Check-Out must be after Check-In.");
                return;
              }

              setAvailabilityStatus({
                loading: true,
                available: null,
                message: "Checking availability..."
              });

              setTimeout(() => {

                setAvailabilityStatus({
                  loading: false,
                  available: true,
                  message: "Room Available"
                });

              }, 1500);

            }}
          >
            CHECK AVAILABILITY
          </button>
          {availabilityStatus.message && (

            <div
              className={
                availabilityStatus.available
                  ? "availability-success"
                  : availabilityStatus.loading
                    ? "availability-loading"
                    : "availability-error"
              }
            >
              {availabilityStatus.message}
            </div>

          )}

        </div>

        {/* Availability Status */}

        <div className="booking-availability-status">

          <div className="booking-availability-status-card">

            <FaCheckCircle />

            <span>
              3 Deluxe Rooms Available
            </span>

          </div>

          <div className="booking-availability-status-card">

            <FaCheckCircle />

            <span>
              2 Suite Rooms Available
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AvailabilityCheck;
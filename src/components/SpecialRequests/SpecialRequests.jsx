import "./SpecialRequests.css";

function SpecialRequests({
  bookingData,
  setBookingData,
}) {
  return (
    <section className="booking-special-section">

      <h2 className="booking-special-title">
        6. SPECIAL REQUESTS
      </h2>

      <div className="booking-special-options">

        <label className="booking-special-option">
          <input
            type="checkbox"
            checked={bookingData.earlyCheckIn}
            onChange={(e) =>
              setBookingData({
                ...bookingData,
                earlyCheckIn: e.target.checked,
              })
            }
          />
          <span>Early Check-In (Subject to availability)</span>
        </label>

        <label className="booking-special-option">
          <input
            type="checkbox"
            checked={bookingData.lateCheckOut}
            onChange={(e) =>
              setBookingData({
                ...bookingData,
                lateCheckOut: e.target.checked,
              })
            }
          />
          <span>Late Check-Out (Subject to availability)</span>
        </label>

        <label className="booking-special-option">
          <input
            type="checkbox"
            checked={bookingData.airportTransfer}
            onChange={(e) =>
              setBookingData({
                ...bookingData,
                airportTransfer: e.target.checked,
              })
            }
          />
          <span>Airport Transfer (Paid)</span>
        </label>

      </div>

      <div className="booking-special-textarea-box">
        <label>Other Requests</label>

        <textarea
          placeholder="Write your special requests..."
          rows="5"
          className="booking-special-textarea"
          value={bookingData.specialRequest}
          onChange={(e) =>
            setBookingData({
              ...bookingData,
              specialRequest: e.target.value,
            })
          }
        />
      </div>

    </section>
  );
}

export default SpecialRequests;
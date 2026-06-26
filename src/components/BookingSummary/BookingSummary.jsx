import "./BookingSummary.css";

function BookingSummary({ room, bookingData }) {
  const roomPrice = room?.price || 0;
  // If no room is selected
  if (!room) {
    return (
      <section className="booking-summary-card">

        <h2 className="booking-summary-title">
          8. BOOKING SUMMARY
        </h2>

        <div className="booking-summary-empty">
          <p>Please select a room to view your booking summary.</p>
        </div>

      </section>
    );
  }

  // Number of nights
  let nights = 1;

  if (bookingData.checkIn && bookingData.checkOut) {

    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);

    const diff =
      (checkOut - checkIn) /
      (1000 * 60 * 60 * 24);

    nights = diff > 0 ? diff : 1;
  }

  // Add-on charges
  let addOnTotal = 0;

  if (bookingData.earlyCheckIn)
    addOnTotal += 500;

  if (bookingData.lateCheckOut)
    addOnTotal += 500;

  if (bookingData.airportTransfer)
    addOnTotal += 1000;

  // Room subtotal
  const subtotal = roomPrice * nights;

  // Coupon discount
  const discount = bookingData.discount || 0;

  // GST (18%)
  const gst = Math.round(
    (subtotal + addOnTotal - discount) * 0.18
  );

  // Final Total
  const total =
    subtotal +
    addOnTotal -
    discount +
    gst;
  return (
    <section className="booking-summary-card">

      <h2 className="booking-summary-title">
        8. BOOKING SUMMARY
      </h2>

      <div className="booking-summary-details">

        <div className="booking-summary-row">
          <span>Room Type</span>
          <strong>{room?.name || "-"}</strong>
        </div>

        <div className="booking-summary-row">
          <span>Price / Night</span>
          <strong>
            <strong>
              ₹{room?.price?.toLocaleString() || 0}
            </strong>
          </strong>
        </div>

        <div className="booking-summary-row">
          <span>Nights</span>
          <strong>{nights}</strong>
        </div>

        <div className="booking-summary-row">
          <span>Guests</span>
          <strong>{bookingData.guests}</strong>
        </div>

        <div className="booking-summary-row">
          <span>Subtotal</span>
          <strong>
            ₹{subtotal.toLocaleString()}
          </strong>
        </div>

        <div className="booking-summary-row">
          <span>Add-ons</span>
          <strong>
            ₹{addOnTotal.toLocaleString()}
          </strong>
        </div>

        <div className="booking-summary-row booking-summary-discount">
          <span>
            Discount
            {bookingData.couponApplied &&
              ` (${bookingData.couponCode})`}
          </span>

          <strong>
            -₹{discount.toLocaleString()}
          </strong>
        </div>

        <div className="booking-summary-row">
          <span>GST (18%)</span>
          <strong>
            ₹{gst.toLocaleString()}
          </strong>
        </div>

      </div>

      <div className="booking-summary-total">
        <span>TOTAL AMOUNT</span>
        <h3>
          ₹{total.toLocaleString()}
        </h3>
      </div>
    </section>
  );
}

export default BookingSummary;
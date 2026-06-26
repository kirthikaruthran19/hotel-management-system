import "./BookingDetailsModal.css";


function BookingDetailsModal({
  isOpen,
  onClose,
  booking,
}) {
  if (!isOpen || !booking) return null;

  const room = booking.room || {};

  return (
    <div className="booking-modal-overlay">
      <div className="booking-modal">

        {/* ================= HEADER ================= */}

        <div className="booking-modal-header">

          <div>
            <h2>Booking Details</h2>

            <p className="booking-modal-subtitle">
              View your complete reservation information
            </p>
          </div>

          <button
            className="booking-modal-close-btn"
            onClick={onClose}
          >
            ×
          </button>

        </div>

        <div className="booking-modal-content">

          {/* ================= ROOM DETAILS ================= */}

          <section className="booking-section">

            <h3 className="booking-section-title">
              🏨 Room Details
            </h3>

            <div className="booking-room-card">

              <img
                src={
                  room.image ||
                  room.roomImage ||
                  "/images/no-room.jpg"
                }
                alt={room.name || "Room"}
                className="booking-room-image"
              />

              <div className="booking-room-info">

                <h4>
                  {room.name ||
                    room.title ||
                    room.roomName ||
                    "Luxury Room"}
                </h4>

                <p>
                  <strong>Category:</strong>{" "}
                  {room.category || "Premium"}
                </p>

                <p>
                  <strong>Price / Night:</strong>{" "}
                  ₹
                  {(
                    room.price ||
                    room.pricePerNight ||
                    0
                  ).toLocaleString()}
                </p>

                <span className="booking-status-badge">
                  {booking.bookingStatus}
                </span>

              </div>

            </div>

          </section>

          {/* ================= GUEST DETAILS ================= */}

          <section className="booking-section">

            <h3 className="booking-section-title">
              👤 Guest Details
            </h3>

            <div className="booking-grid">

              <div className="booking-card">

                <span>Full Name</span>

                <strong>
                  {booking.fullName || "-"}
                </strong>

              </div>

              <div className="booking-card">

                <span>Email</span>

                <strong>
                  {booking.email || "-"}
                </strong>

              </div>

              <div className="booking-card">

                <span>Phone</span>

                <strong>
                  {booking.phone || "-"}
                </strong>

              </div>

              <div className="booking-card">

                <span>Guests</span>

                <strong>
                  {booking.guests}
                </strong>

              </div>

            </div>

          </section>

          {/* ================= ADDRESS ================= */}

          <section className="booking-section">

            <h3 className="booking-section-title">
              📍 Address
            </h3>

            <div className="booking-grid">

              <div className="booking-card">

                <span>Country</span>

                <strong>
                  {booking.country || "-"}
                </strong>

              </div>

              <div className="booking-card">

                <span>City</span>

                <strong>
                  {booking.city || "-"}
                </strong>

              </div>

              <div className="booking-card booking-full-width">

                <span>Address</span>

                <strong>
                  {booking.address || "-"}
                </strong>

              </div>

              <div className="booking-card">

                <span>Zip Code</span>

                <strong>
                  {booking.zipCode || "-"}
                </strong>

              </div>

            </div>

          </section>
                    {/* ================= STAY DETAILS ================= */}

          <section className="booking-section">

            <h3 className="booking-section-title">
              📅 Stay Details
            </h3>

            <div className="booking-grid">

              <div className="booking-card">
                <span>Booking ID</span>
                <strong>{booking.bookingId}</strong>
              </div>

              <div className="booking-card">
                <span>Check In</span>
                <strong>{booking.checkIn || "-"}</strong>
              </div>

              <div className="booking-card">
                <span>Check Out</span>
                <strong>{booking.checkOut || "-"}</strong>
              </div>

              <div className="booking-card">
                <span>Booking Date</span>
                <strong>
                  {booking.bookingDate
                    ? new Date(booking.bookingDate).toLocaleDateString()
                    : "-"}
                </strong>
              </div>

            </div>

          </section>

          {/* ================= ADD-ONS ================= */}

          <section className="booking-section">

            <h3 className="booking-section-title">
              🎁 Add-ons
            </h3>

            {booking.addOns && booking.addOns.length > 0 ? (

              <div className="booking-addons">

                {booking.addOns.map((item, index) => (

                  <span
                    key={index}
                    className="booking-addon-chip"
                  >
                    {item}
                  </span>

                ))}

              </div>

            ) : (

              <p className="booking-empty-text">
                No add-ons selected
              </p>

            )}

            {booking.specialRequest && (

              <div className="booking-special-request">

                <h4>Special Request</h4>

                <p>{booking.specialRequest}</p>

              </div>

            )}

          </section>

          {/* ================= COUPON ================= */}

          <section className="booking-section">

            <h3 className="booking-section-title">
              🎟 Coupon & Discount
            </h3>

            <div className="booking-grid">

              <div className="booking-card">

                <span>Coupon Code</span>

                <strong>
                  {booking.couponCode || "Not Applied"}
                </strong>

              </div>

              <div className="booking-card">

                <span>Discount</span>

                <strong>
                  ₹{booking.discount || 0}
                </strong>

              </div>

            </div>

          </section>

          {/* ================= PAYMENT ================= */}

          <section className="booking-section">

            <h3 className="booking-section-title">
              💳 Payment Details
            </h3>

            <div className="booking-grid">

              <div className="booking-card">

                <span>Payment Method</span>

                <strong>
                  {booking.paymentMethod}
                </strong>

              </div>

              <div className="booking-card">

                <span>Payment Status</span>

                <strong className="booking-payment-success">
                  {booking.paymentStatus}
                </strong>

              </div>

              {booking.paymentMethod === "UPI" && (

                <div className="booking-card">

                  <span>UPI ID</span>

                  <strong>
                    {booking.paymentDetails?.upiId || "-"}
                  </strong>

                </div>

              )}

              {booking.paymentMethod === "Card" && (

                <>

                  <div className="booking-card">

                    <span>Card Holder</span>

                    <strong>
                      {booking.paymentDetails?.cardHolder || "-"}
                    </strong>

                  </div>

                  <div className="booking-card">

                    <span>Card Number</span>

                    <strong>
                      {booking.paymentDetails?.cardNumber || "-"}
                    </strong>

                  </div>

                </>

              )}

              {booking.paymentMethod === "Net Banking" && (

                <div className="booking-card">

                  <span>Bank</span>

                  <strong>
                    {booking.paymentDetails?.bank || "-"}
                  </strong>

                </div>

              )}

              {booking.paymentMethod === "Wallet" && (

                <div className="booking-card">

                  <span>Wallet</span>

                  <strong>
                    {booking.paymentDetails?.walletName || "-"}
                  </strong>

                </div>

              )}

            </div>

          </section>

          {/* ================= PRICE SUMMARY ================= */}

          <section className="booking-section">

            <h3 className="booking-section-title">
              💰 Price Summary
            </h3>

            <div className="booking-price-summary">

              <div className="booking-price-row">

                <span>Room Price</span>

                <strong>
                  ₹
                  {(
                    room.price ||
                    room.pricePerNight ||
                    0
                  ).toLocaleString()}
                </strong>

              </div>

              <div className="booking-price-row">

                <span>Discount</span>

                <strong>
                  ₹{booking.discount || 0}
                </strong>

              </div>

              <div className="booking-price-row booking-total-row">

                <span>Total Paid</span>

                <strong>
                  ₹
                  {(
                    (room.price || room.pricePerNight || 0) -
                    (booking.discount || 0)
                  ).toLocaleString()}
                </strong>

              </div>

            </div>

          </section>

        </div>

        {/* ================= FOOTER ================= */}

        <div className="booking-modal-footer">

          <button
            className="booking-close-button"
            onClick={onClose}
          >
            Close
          </button>

        </div>

      </div>

    </div>

  );
}

export default BookingDetailsModal;
import "./PaymentMethod.css";
import UpiPayment from "../PaymentForms/UpiPayment";

function PaymentMethod({
  room,
  bookingData,
  setBookingData,
  paymentStatus,
  setPaymentStatus,
  agreements,
  validateBooking,
}) {
  return (
    <section className="booking-payment-card">

      <h2 className="booking-payment-title">
        9. PAYMENT METHOD
      </h2>

      <div className="booking-payment-options">

        {/* UPI */}

        <label className="booking-payment-option">
          <input
            type="radio"
            name="payment"
            value="UPI"
            checked={bookingData.paymentMethod === "UPI"}
            onChange={(e) =>
              setBookingData({
                ...bookingData,
                paymentMethod: e.target.value,
              })
            }
          />
          <span>UPI</span>
        </label>


        {/* Pay at Hotel */}

        <label className="booking-payment-option">
          <input
            type="radio"
            name="payment"
            value="Pay at Hotel"
            checked={bookingData.paymentMethod === "Pay at Hotel"}
            onChange={(e) =>
              setBookingData({
                ...bookingData,
                paymentMethod: e.target.value,
              })
            }
          />
          <div>
            <span>Pay At Hotel (Cash / Card)</span>
            <small>Pay at the time of check-in</small>
          </div>
        </label>

      </div>

      {/* Dynamic Payment Forms */}

      {bookingData.paymentMethod === "UPI" && (
        <UpiPayment
          bookingData={bookingData}
          setBookingData={setBookingData}
          paymentStatus={paymentStatus}
          setPaymentStatus={setPaymentStatus}
          agreements={agreements}
          validateBooking={validateBooking}
        />
      )}
      {bookingData.paymentMethod === "Pay at Hotel" && (

        <div className="pay-at-hotel-box">

          <h3>Pay at Hotel</h3>

          <p>
            You can pay your booking amount at the hotel reception during check-in.
          </p>

          <p>
            Payment Status: <strong>Pending</strong>
          </p>

        </div>

      )}

    </section>
  );
}

export default PaymentMethod;
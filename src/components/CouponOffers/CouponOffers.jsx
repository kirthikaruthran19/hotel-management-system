import "./CouponOffers.css";
import { useState } from "react";
function CouponOffers({
  room,
  bookingData,
  setBookingData,
}) {
  const [message, setMessage] = useState("");
  const coupons = [
    {
      code: "WELCOME10",
      description: "Get 10% off on total booking",
    },
    {
      code: "SUMMER20",
      description: "Get 20% off on total booking",
    },
    {
      code: "LUXURY15",
      description: "Get 15% off on total booking",
    },
  ];
  const handleApplyCoupon = () => {

    // Step 1: Check dates first
    if (!bookingData.checkIn || !bookingData.checkOut) {
      setMessage("Please select Check-In and Check-Out dates first.");
      return;
    }

    if (bookingData.couponApplied) {
      setMessage("Coupon already applied.");
      return;
    }

    const code = bookingData.couponCode.trim();

    const roomPrice = room?.price || 0;
    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);

    const diffDays =
      Math.max(
        1,
        Math.ceil(
          (checkOut - checkIn) /
          (1000 * 60 * 60 * 24)
        )
      );

    const subtotal = roomPrice * diffDays;

    let discount = 0;

    switch (code) {

      case "WELCOME10":
        discount = Math.round(subtotal * 0.10);
        break;

      case "SUMMER20":
        discount = Math.round(subtotal * 0.20);
        break;

      case "LUXURY15":
        discount = Math.round(subtotal * 0.15);
        break;

      case "GRAND500":
        discount = 500;
        break;

      default:
        setMessage("Invalid coupon code.");
        return;
    }
    setBookingData({
      ...bookingData,
      discount,
      couponApplied: true,
    });

    setMessage(`Coupon ${code} applied successfully.`);
  };
  return (
    <section className="booking-coupon-section">

      <h2 className="booking-coupon-title">
        7. COUPON & OFFERS
      </h2>

      <div className="booking-coupon-input-wrapper">

        <input
          type="text"
          placeholder="Enter coupon code"
          className="booking-coupon-input"
          value={bookingData.couponCode}
          onChange={(e) =>
            setBookingData({
              ...bookingData,
              couponCode: e.target.value.toUpperCase(),
            })
          }
        />

        <button
          className="booking-coupon-btn"
          onClick={handleApplyCoupon}
        >
          APPLY
        </button>

      </div>
      {message && (
        <p
          className={
            bookingData.couponApplied
              ? "coupon-success"
              : "coupon-error"
          }
        >
          {message}
        </p>
      )}

      <div className="booking-coupon-list">

        <h4 className="booking-coupon-heading">
          Available Coupons
        </h4>

        {coupons.map((coupon) => (
          <div
            key={coupon.code}
            className="booking-coupon-item"
          >
            <div>
              <h5>{coupon.code}</h5>
              <p>{coupon.description}</p>
            </div>

            <button className="booking-coupon-apply-btn">
              APPLY
            </button>
          </div>
        ))}

      </div>

    </section>
  );
}

export default CouponOffers;
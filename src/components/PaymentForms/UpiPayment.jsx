import "./UpiPayment.css";

function UpiPayment({
    bookingData,
    setBookingData,
    paymentStatus,
    setPaymentStatus,
    validateBooking,
}) {
    return (
        <div className="upi-payment-form">

            <h3>UPI Payment</h3>

            <div className="upi-payment-field">

                <label>UPI ID</label>

                <input
                    type="text"
                    placeholder="example@ybl"
                    value={bookingData.paymentDetails.upiId}
                    onChange={(e) =>
                        setBookingData({
                            ...bookingData,
                            paymentDetails: {
                                ...bookingData.paymentDetails,
                                upiId: e.target.value,
                            },
                        })
                    }
                />

            </div>

            <small>
                Example: suresh@ybl
            </small>
            <button
                className="upi-verify-btn"
                onClick={() => {

                    // Validate the booking first
                    const error = validateBooking();

                    if (error) {

                        setPaymentStatus({
                            verified: false,
                            loading: false,
                            paid: false,
                            message: error,
                        });

                        return;
                    }

                    // Now validate the UPI ID
                    const upi = bookingData.paymentDetails.upiId.trim();

                    if (!upi) {

                        setPaymentStatus({
                            verified: false,
                            loading: false,
                            paid: false,
                            message: "Please enter your UPI ID",
                        });

                        return;
                    }

                    if (!upi.includes("@")) {

                        setPaymentStatus({
                            verified: false,
                            loading: false,
                            paid: false,
                            message: "Invalid UPI ID",
                        });

                        return;
                    }

                    setPaymentStatus({
                        verified: true,
                        loading: false,
                        paid: false,
                        message: "UPI Verified ✓",
                    });

                }}
            >
                Verify UPI
            </button>
            {paymentStatus.message && (

                <p
                    className={
                        paymentStatus.verified
                            ? "upi-success"
                            : "upi-error"
                    }
                >
                    {paymentStatus.message}
                </p>

            )}
            <button
                className="upi-pay-btn"
                disabled={!paymentStatus.verified}
                onClick={() => {

                    setPaymentStatus({
                        ...paymentStatus,
                        loading: true,
                        message: "Processing Payment...",
                    });

                    setTimeout(() => {

                        setPaymentStatus({
                            verified: true,
                            loading: false,
                            paid: true,
                            message: "Payment Successful ✓",
                        });

                    }, 2500);

                }}
            >
                {paymentStatus.loading ? "Processing..." : "Pay Now"}
            </button>

        </div>
    );
}

export default UpiPayment;
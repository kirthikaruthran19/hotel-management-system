import "./PaymentSuccessModal.css";

import { downloadInvoice } from "../../utils/invoiceGenerator";

function PaymentSuccessModal({
    open,
    bookingId,
    booking,
    onContinue,
}) {

    if (!open) return null;

    return (

        <div className="payment-modal-overlay">

            <div className="payment-modal">

                <div className="payment-success-icon">

                    ✅

                </div>

                <h2>

                    Payment Successful

                </h2>

                <p>

                    Your payment has been completed successfully.

                </p>

                <div className="payment-booking-id">

                    <span>Booking ID</span>

                    <strong>{bookingId}</strong>

                </div>
                <button
                    className="payment-download-btn"
                    onClick={() => downloadInvoice(booking)}
                >
                    📄 Download Invoice
                </button>

                <button
                    className="payment-continue-btn"
                    onClick={onContinue}
                >
                    Continue
                </button>

            </div>

        </div>

    );

}

export default PaymentSuccessModal;
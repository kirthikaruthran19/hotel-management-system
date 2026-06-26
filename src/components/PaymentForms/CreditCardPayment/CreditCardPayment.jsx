import { useState } from "react";
import "./CreditCardPayment.css";

function CreditCardPayment({
    amount = 0,
    onPaymentSuccess,
    onPaymentFailed,
}) {

    // ===============================
    // STATES
    // ===============================

    const [cardData, setCardData] = useState({
        cardHolder: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
    });

    const [errors, setErrors] = useState({});

    const [paymentStatus, setPaymentStatus] = useState({
        verified: false,
        loading: false,
        paid: false,
        message: "",
    });

    // ===============================
    // INPUT HANDLER
    // ===============================

    const handleChange = (e) => {

        let { name, value } = e.target;

        // -------------------
        // Card Holder
        // -------------------

        if (name === "cardHolder") {
            value = value.replace(/[^a-zA-Z ]/g, "");
        }

        // -------------------
        // Card Number
        // -------------------

        if (name === "cardNumber") {

            value = value
                .replace(/\D/g, "")
                .substring(0, 16);

            value = value
                .replace(/(.{4})/g, "$1 ")
                .trim();
        }

        // -------------------
        // Expiry
        // -------------------

        if (name === "expiry") {

            value = value
                .replace(/\D/g, "")
                .substring(0, 4);

            if (value.length > 2) {
                value =
                    value.slice(0, 2) +
                    "/" +
                    value.slice(2);
            }
        }

        // -------------------
        // CVV
        // -------------------

        if (name === "cvv") {

            value = value
                .replace(/\D/g, "")
                .substring(0, 3);
        }

        setCardData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    // ===============================
    // VALIDATION
    // ===============================

    const validateCard = () => {

        const newErrors = {};

        // Card Holder

        if (!cardData.cardHolder.trim()) {

            newErrors.cardHolder =
                "Card holder name is required.";
        }

        // Card Number

        const number =
            cardData.cardNumber.replace(/\s/g, "");

        if (!number) {

            newErrors.cardNumber =
                "Card number is required.";

        } else if (number.length !== 16) {

            newErrors.cardNumber =
                "Card number must contain 16 digits.";
        }

        // Expiry

        if (!cardData.expiry) {

            newErrors.expiry =
                "Expiry date is required.";

        } else {

            const parts =
                cardData.expiry.split("/");

            if (parts.length !== 2) {

                newErrors.expiry =
                    "Use MM/YY format.";

            } else {

                const month =
                    Number(parts[0]);

                if (month < 1 || month > 12) {

                    newErrors.expiry =
                        "Invalid expiry month.";
                }
            }
        }

        // CVV

        if (!cardData.cvv) {

            newErrors.cvv =
                "CVV is required.";

        } else if (cardData.cvv.length !== 3) {

            newErrors.cvv =
                "CVV must contain 3 digits.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // ===============================
    // VERIFY CARD
    // ===============================

    const handleVerifyCard = () => {

        if (!validateCard()) {

            setPaymentStatus({
                verified: false,
                loading: false,
                paid: false,
                message:
                    "Please fix the highlighted fields.",
            });

            return;
        }

        setPaymentStatus({
            verified: true,
            loading: false,
            paid: false,
            message:
                "Card Verified Successfully ✓",
        });
    };

    // ===============================
    // PAY NOW
    // ===============================

    const handlePayNow = () => {

        if (!paymentStatus.verified) {

            setPaymentStatus({
                verified: false,
                loading: false,
                paid: false,
                message:
                    "Please verify your card first.",
            });

            return;
        }

        setPaymentStatus({
            verified: true,
            loading: true,
            paid: false,
            message:
                "Processing payment...",
        });

        setTimeout(() => {

            const payment = {
                paymentMethod: "Credit Card",
                amount,
                paymentDate: new Date().toISOString(),
                cardHolder:
                    cardData.cardHolder,
                lastFourDigits:
                    cardData.cardNumber
                        .replace(/\s/g, "")
                        .slice(-4),
                status: "Paid",
            };

            setPaymentStatus({
                verified: true,
                loading: false,
                paid: true,
                message:
                    "Payment Successful ✓",
            });

            if (onPaymentSuccess) {
                onPaymentSuccess(payment);
            }

        }, 2500);
    };

    // ===============================
    // PART 2 STARTS FROM RETURN()
    // ===============================

    return (
                <div className="credit-card-payment">

            <h2 className="cc-title">
                Credit Card Payment
            </h2>

            <div className="cc-form">

                {/* Card Holder */}

                <div className="cc-input-group">
                    <label htmlFor="cardHolder">
                        Card Holder Name
                    </label>

                    <input
                        id="cardHolder"
                        type="text"
                        name="cardHolder"
                        placeholder="John Doe"
                        value={cardData.cardHolder}
                        onChange={handleChange}
                        autoComplete="cc-name"
                    />

                    {errors.cardHolder && (
                        <small className="cc-error">
                            {errors.cardHolder}
                        </small>
                    )}
                </div>

                {/* Card Number */}

                <div className="cc-input-group">
                    <label htmlFor="cardNumber">
                        Card Number
                    </label>

                    <input
                        id="cardNumber"
                        type="text"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardData.cardNumber}
                        onChange={handleChange}
                        autoComplete="cc-number"
                    />

                    {errors.cardNumber && (
                        <small className="cc-error">
                            {errors.cardNumber}
                        </small>
                    )}
                </div>

                {/* Expiry & CVV */}

                <div className="cc-row">

                    <div className="cc-input-group">
                        <label htmlFor="expiry">
                            Expiry Date
                        </label>

                        <input
                            id="expiry"
                            type="text"
                            name="expiry"
                            placeholder="MM/YY"
                            value={cardData.expiry}
                            onChange={handleChange}
                            autoComplete="cc-exp"
                        />

                        {errors.expiry && (
                            <small className="cc-error">
                                {errors.expiry}
                            </small>
                        )}
                    </div>

                    <div className="cc-input-group">
                        <label htmlFor="cvv">
                            CVV
                        </label>

                        <input
                            id="cvv"
                            type="password"
                            name="cvv"
                            placeholder="123"
                            value={cardData.cvv}
                            onChange={handleChange}
                            autoComplete="cc-csc"
                        />

                        {errors.cvv && (
                            <small className="cc-error">
                                {errors.cvv}
                            </small>
                        )}
                    </div>

                </div>

                {/* Amount */}

                <div className="cc-payment-amount">

                    <h3>Amount to Pay</h3>

                    <span>
                        ₹{amount}
                    </span>

                </div>

                {/* Buttons */}

                <div className="cc-actions">

                    <button
                        type="button"
                        className="cc-verify-btn"
                        onClick={handleVerifyCard}
                        disabled={paymentStatus.loading}
                    >
                        Verify Card
                    </button>

                    <button
                        type="button"
                        className="cc-pay-btn"
                        onClick={handlePayNow}
                        disabled={
                            paymentStatus.loading ||
                            !paymentStatus.verified
                        }
                    >
                        {paymentStatus.loading
                            ? "Processing..."
                            : "Pay Now"}
                    </button>

                </div>

                {/* Status */}

                {paymentStatus.message && (

                    <div
                        className={`cc-payment-status ${
                            paymentStatus.paid
                                ? "success"
                                : paymentStatus.verified
                                ? "verified"
                                : "error"
                        }`}
                    >
                        {paymentStatus.message}
                    </div>

                )}

            </div>

        </div>
    );
}

export default CreditCardPayment;
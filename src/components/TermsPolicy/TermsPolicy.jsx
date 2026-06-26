import "./TermsPolicy.css";
import { FaLock } from "react-icons/fa";
import {
    FaShieldAlt,
    FaUndo,
    FaCheckCircle,
    FaUserShield,
} from "react-icons/fa";

function TermsPolicy({
    agreements,
    setAgreements,
}) {

    return (

        <section className="booking-policy-section">

            <div className="booking-policy-card">

                <h2 className="booking-policy-title">
                    10. TERMS & CANCELLATION POLICY
                </h2>

                <p className="booking-policy-subtitle">
                    Please read and accept the following policies before confirming your booking.
                </p>

                <div className="booking-policy-content">

                    {/* ================= LEFT SIDE ================= */}

                    <div className="booking-policy-left">

                        <label className="booking-policy-checkbox">

                            <input
                                type="checkbox"
                                checked={agreements.terms}
                                onChange={(e) =>
                                    setAgreements({
                                        ...agreements,
                                        terms: e.target.checked,
                                    })
                                }
                            />

                            <span>
                                I agree to the
                                <strong> Terms & Conditions</strong>
                            </span>

                        </label>

                        <label className="booking-policy-checkbox">

                            <input
                                type="checkbox"
                                checked={agreements.cancellation}
                                onChange={(e) =>
                                    setAgreements({
                                        ...agreements,
                                        cancellation: e.target.checked,
                                    })
                                }
                            />

                            <span>
                                I agree to the
                                <strong> Cancellation Policy</strong>
                            </span>

                        </label>

                    </div>

                    {/* ================= RIGHT SIDE ================= */}

                    <div className="booking-policy-features">

                        <div className="booking-policy-feature">

                            <FaUndo className="booking-policy-icon" />

                            <div>

                                <h4>Free Cancellation</h4>

                                <p>
                                    Cancel up to 24 hours before
                                    check-in for free.
                                </p>

                            </div>

                        </div>

                        <div className="booking-policy-feature">

                            <FaShieldAlt className="booking-policy-icon" />

                            <div>

                                <h4>Secure Payments</h4>

                                <p>
                                    Your payment information is
                                    encrypted and completely secure.
                                </p>

                            </div>

                        </div>

                        <div className="booking-policy-feature">

                            <FaCheckCircle className="booking-policy-icon" />

                            <div>

                                <h4>Instant Confirmation</h4>

                                <p>
                                    Receive your booking confirmation
                                    immediately after payment.
                                </p>

                            </div>

                        </div>

                        <div className="booking-policy-feature">

                            <FaUserShield className="booking-policy-icon" />

                            <div>

                                <h4>Privacy Protected</h4>

                                <p>
                                    Your personal information is never
                                    shared with third parties.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>
                                {/* ================= VALIDATION MESSAGE ================= */}

                {!agreements.terms || !agreements.cancellation ? (

                    <div className="booking-policy-warning">

                        <FaLock className="booking-policy-warning-icon" />

                        <p>
                            Please accept both the
                            <strong> Terms & Conditions </strong>
                            and
                            <strong> Cancellation Policy </strong>
                            before confirming your booking.
                        </p>

                    </div>

                ) : (

                    <div className="booking-policy-success">

                        <FaCheckCircle className="booking-policy-success-icon" />

                        <p>
                            Great! You have accepted all required
                            booking policies.
                        </p>

                    </div>

                )}

                {/* ================= CONFIRM BUTTON ================= */}

                

            </div>

        </section>

    );
}

export default TermsPolicy;
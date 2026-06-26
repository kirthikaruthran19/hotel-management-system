import "./OffersCTA.css";
import ctaBg from "../../../../assets/images/offers/cta-background.jpg";
import { FiTag } from "react-icons/fi";
import { FiShield } from "react-icons/fi";
import { FiHeadphones } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
function OffersCTA() {
    const navigate = useNavigate();
    return (
        <section className="offers-cta">
            <div
                className="offers-cta-banner"
                style={{
                    backgroundImage: `url(${ctaBg})`,
                }}
            >
                <div className="offers-cta-overlay">

                    <div className="offers-cta-content">
                        <h2>
                            READY FOR A LUXURY STAY?
                        </h2>

                        <p>
                            Book Direct & Save More
                        </p>

                        <button onClick={() => navigate("/booking")}>
                            BOOK YOUR STAY →
                        </button>
                    </div>

                    <div className="offers-cta-features">

                        <div className="offers-cta-feature">
                            <FiTag className="offers-cta-icon" />
                            <span>Best Rates Guaranteed</span>
                        </div>

                        <div className="offers-cta-feature">
                            <FiShield className="offers-cta-icon" />
                            <span>Secure Booking</span>
                        </div>

                        <div className="offers-cta-feature">
                            <FiHeadphones className="offers-cta-icon" />
                            <span>24/7 Support</span>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

export default OffersCTA;
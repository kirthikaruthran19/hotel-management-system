import "./SeasonalOffer.css";
import summerOffer from "../../../../assets/images/offers/summer-offer.jpg";

function SeasonalOffer() {
  return (
    <section className="seasonal-offer">
      <div
        className="seasonal-offer-banner"
        style={{
          backgroundImage: `url(${summerOffer})`,
        }}
      >
        <div className="seasonal-offer-overlay">
          <div className="seasonal-offer-content">

            <span className="seasonal-offer-badge">
              LIMITED TIME OFFER
            </span>

            <h2>
              SUMMER SPECIAL OFFER
            </h2>

            <h3>
              SAVE UP TO <span>30%</span>
            </h3>

            <p>
              🚕 Free Airport Pickup
            </p>

            <button>
              EXPLORE OFFER →
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}

export default SeasonalOffer;
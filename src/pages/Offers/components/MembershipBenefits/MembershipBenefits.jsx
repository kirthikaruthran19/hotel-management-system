import "./MembershipBenefits.css";
import rewardsCard from "../../../../assets/images/offers/rewards-card.png";

function MembershipBenefits() {
  return (
    <section className="membership-benefits">
      <div
        className="membership-banner"
        style={{
          backgroundImage: `url(${rewardsCard})`,
        }}
      >
        <div className="membership-overlay">

          <div className="membership-content">
            <h2>
              JOIN GRAND PALACE REWARDS
            </h2>

            <ul>
              <li>Earn Points On Every Stay</li>
              <li>Free Room Upgrades</li>
              <li>Priority Check-In</li>
              <li>Exclusive Member Discounts</li>
            </ul>

            <button>
              JOIN NOW →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default MembershipBenefits;
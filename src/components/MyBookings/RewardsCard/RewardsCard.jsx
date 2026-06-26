import "./RewardsCard.css";

function RewardsCard() {
  return (
    <aside className="booking-rewards-card">

      <h3 className="booking-rewards-title">
        Reward Points
      </h3>

      <h2 className="booking-rewards-points">
        12,450
      </h2>

      <p className="booking-rewards-member">
        Gold Member
      </p>

      <div className="booking-rewards-progress">
        <div className="booking-rewards-progress-fill"></div>
      </div>

      <p className="booking-rewards-next-level">
        1,550 points to Platinum
      </p>

      <button className="booking-rewards-btn">
        View Rewards
      </button>

    </aside>
  );
}

export default RewardsCard;
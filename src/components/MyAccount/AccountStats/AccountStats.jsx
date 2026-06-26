import "./AccountStats.css";

import {
  FaCalendarCheck,
  FaGift,
  FaCrown,
} from "react-icons/fa";

import accountData from "../../../data/accountData";

function AccountStats() {
  return (
    <div className="account-stats-card">

      <h3 className="account-stats-title">
        Account Statistics
      </h3>

      <div className="account-stat-item">
        <FaCalendarCheck />
        <div>
          <span>Total Bookings</span>
          <strong>{accountData.totalBookings}</strong>
        </div>
      </div>

      <div className="account-stat-item">
        <FaGift />
        <div>
          <span>Reward Points</span>
          <strong>{accountData.rewardPoints}</strong>
        </div>
      </div>

      <div className="account-stat-item">
        <FaCrown />
        <div>
          <span>Membership</span>
          <strong>{accountData.membershipLevel}</strong>
        </div>
      </div>

    </div>
  );
}

export default AccountStats;
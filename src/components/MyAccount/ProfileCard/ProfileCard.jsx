import "./ProfileCard.css";

import { FaUserCircle } from "react-icons/fa";

import accountData from "../../../data/accountData";

function ProfileCard() {
  return (
    <div className="account-profile-card">

      <FaUserCircle className="account-profile-avatar" />

      <h3 className="account-profile-name">
        {accountData.fullName}
      </h3>

      <span className="account-profile-badge">
        {accountData.membershipLevel}
      </span>

      <div className="account-profile-completion">

        <p>Profile Completion</p>

        <div className="account-profile-progress">
          <div className="account-profile-progress-fill"></div>
        </div>

        <span>100%</span>

      </div>

    </div>
  );
}

export default ProfileCard;
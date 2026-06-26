import "./ProfileInfo.css";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

import accountData from "../../../data/accountData";

function ProfileInfo() {
  return (
    <div className="account-profile-info">

      <h3 className="account-info-title">
        Profile Information
      </h3>

      <div className="account-info-grid">

        <div className="account-info-item">
          <FaUser />
          <div>
            <span>Full Name</span>
            <strong>{accountData.fullName}</strong>
          </div>
        </div>

        <div className="account-info-item">
          <FaEnvelope />
          <div>
            <span>Email</span>
            <strong>{accountData.email}</strong>
          </div>
        </div>

        <div className="account-info-item">
          <FaPhone />
          <div>
            <span>Phone Number</span>
            <strong>{accountData.phone}</strong>
          </div>
        </div>

        <div className="account-info-item">
          <FaMapMarkerAlt />
          <div>
            <span>City</span>
            <strong>{accountData.city}</strong>
          </div>
        </div>

        <div className="account-info-item">
          <FaCalendarAlt />
          <div>
            <span>Member Since</span>
            <strong>{accountData.memberSince}</strong>
          </div>
        </div>

      </div>

    </div>
  );
}

export default ProfileInfo;
import "./AccountActions.css";

import { FaUserEdit, FaLock } from "react-icons/fa";

function AccountActions({
  onEditProfile,
  onChangePassword,
}) {
  return (
    <section className="account-actions-section">

      <div
        className="account-action-card"
        onClick={onEditProfile}
      >
        <div className="account-action-icon">
          <FaUserEdit />
        </div>

        <div className="account-action-content">
          <h3>Edit Profile</h3>

          <p>
            Update your personal information
            and account details.
          </p>
        </div>
      </div>

      <div
        className="account-action-card"
        onClick={onChangePassword}
      >
        <div className="account-action-icon">
          <FaLock />
        </div>

        <div className="account-action-content">
          <h3>Change Password</h3>

          <p>
            Keep your account secure with a
            strong password.
          </p>
        </div>
      </div>

    </section>
  );
}

export default AccountActions;
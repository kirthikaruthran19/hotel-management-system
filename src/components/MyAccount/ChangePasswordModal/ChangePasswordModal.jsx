import "./ChangePasswordModal.css";

function ChangePasswordModal({
  isOpen,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="account-password-modal-overlay">

      <div className="account-password-modal">

        <div className="account-password-modal-header">
          <h2>Change Password</h2>

          <button
            className="account-password-modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form className="account-password-form">

          <div className="account-password-form-group">
            <label>Current Password</label>

            <input
              type="password"
              placeholder="Enter Current Password"
            />
          </div>

          <div className="account-password-form-group">
            <label>New Password</label>

            <input
              type="password"
              placeholder="Enter New Password"
            />
          </div>

          <div className="account-password-form-group">
            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Confirm Password"
            />
          </div>

          <div className="account-password-form-actions">

            <button
              type="button"
              className="account-password-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="account-password-save-btn"
            >
              Update Password
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default ChangePasswordModal;
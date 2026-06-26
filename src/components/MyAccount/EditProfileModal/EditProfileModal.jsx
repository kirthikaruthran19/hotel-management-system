import "./EditProfileModal.css";

function EditProfileModal({
  isOpen,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="account-edit-modal-overlay">

      <div className="account-edit-modal">

        <div className="account-edit-modal-header">
          <h2>Edit Profile</h2>

          <button
            className="account-edit-modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form className="account-edit-form">

          <div className="account-edit-form-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter Full Name"
            />
          </div>

          <div className="account-edit-form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter Email"
            />
          </div>

          <div className="account-edit-form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              placeholder="Enter Phone Number"
            />
          </div>

          <div className="account-edit-form-group">
            <label>City</label>

            <input
              type="text"
              placeholder="Enter City"
            />
          </div>

          <div className="account-edit-form-actions">

            <button
              type="button"
              className="account-edit-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="account-edit-save-btn"
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditProfileModal;
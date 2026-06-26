import styles from "./BookingSettings.module.css";

function BookingSettings() {
  return (
    <div className={styles.card}>
      <h2>Booking Settings</h2>
      <p>Manage booking rules and policies</p>

      <div className={styles.content}>

        <div className={styles.field}>
          <label>Advance Booking Days</label>
          <input
            type="number"
            defaultValue="365"
          />
        </div>

        <div className={styles.field}>
          <label>Cancellation Policy (Hours)</label>
          <input
            type="number"
            defaultValue="24"
          />
        </div>

        <div className={styles.toggleRow}>
          <div>
            <h4>Allow Cancellation</h4>
            <span>
              Allow users to cancel bookings
            </span>
          </div>

          <input
            type="checkbox"
            defaultChecked
          />
        </div>

        <div className={styles.toggleRow}>
          <div>
            <h4>Allow Date Modification</h4>
            <span>
              Allow users to modify booking dates
            </span>
          </div>

          <input
            type="checkbox"
            defaultChecked
          />
        </div>

        <button>
          Save Changes
        </button>

      </div>
    </div>
  );
}

export default BookingSettings;
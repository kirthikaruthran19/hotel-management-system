import styles from "./GeneralSettings.module.css";

function GeneralSettings() {
  return (
    <div className={styles.card}>

      <h2>General Settings</h2>
      <p>Update general preferences</p>

      <div className={styles.content}>

        <div className={styles.row}>
          <span>Hotel Status</span>
          <input type="checkbox" defaultChecked />
        </div>

        <div className={styles.row}>
          <span>Allow New Bookings</span>
          <input type="checkbox" defaultChecked />
        </div>

        <select>
          <option>INR (₹)</option>
          <option>USD ($)</option>
        </select>

        <select>
          <option>DD-MM-YYYY</option>
          <option>MM-DD-YYYY</option>
        </select>

        <select>
          <option>12 Hours</option>
          <option>24 Hours</option>
        </select>

        <button>Save Changes</button>

      </div>
    </div>
  );
}

export default GeneralSettings;
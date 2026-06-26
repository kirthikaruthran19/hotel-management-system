import styles from "./PaymentSettings.module.css";

function PaymentSettings() {
  return (
    <div className={styles.card}>
      <h2>Payment Settings</h2>
      <p>Configure payment methods and taxes</p>

      <div className={styles.content}>

        <div className={styles.field}>
          <label>GST Percentage (%)</label>
          <input
            type="number"
            defaultValue="18"
          />
        </div>

        <div className={styles.toggleRow}>
          <div>
            <h4>Enable Cash Payment</h4>
            <span>
              Allow cash payment at hotel
            </span>
          </div>

          <input
            type="checkbox"
            defaultChecked
          />
        </div>

        <div className={styles.toggleRow}>
          <div>
            <h4>Enable Online Payment</h4>
            <span>
              Allow online payment for bookings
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

export default PaymentSettings;
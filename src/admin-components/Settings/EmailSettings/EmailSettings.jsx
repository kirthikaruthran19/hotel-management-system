import styles from "./EmailSettings.module.css";

function EmailSettings() {
  return (
    <div className={styles.card}>
      <h2>Email Settings</h2>
      <p>Configure email preferences</p>

      <div className={styles.content}>

        <div className={styles.field}>
          <label>SMTP Host</label>
          <input
            type="text"
            defaultValue="smtp.gmail.com"
          />
        </div>

        <div className={styles.field}>
          <label>SMTP Port</label>
          <input
            type="number"
            defaultValue="587"
          />
        </div>

        <div className={styles.field}>
          <label>Email Address</label>
          <input
            type="email"
            defaultValue="info@grandpalace.com"
          />
        </div>

        <div className={styles.field}>
          <label>Sender Name</label>
          <input
            type="text"
            defaultValue="Grand Palace Hotel"
          />
        </div>

        <button>
          Save Changes
        </button>

      </div>
    </div>
  );
}

export default EmailSettings;
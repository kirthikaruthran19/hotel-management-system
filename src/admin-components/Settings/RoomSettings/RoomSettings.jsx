import styles from "./RoomSettings.module.css";

function RoomSettings() {
  return (
    <div className={styles.card}>

      <h2>Room Settings</h2>
      <p>Manage room pricing and taxes</p>

      <div className={styles.form}>

        <div className={styles.field}>
          <label>Base Price Tax (%)</label>
          <input
            type="number"
            defaultValue="12"
          />
        </div>

        <div className={styles.field}>
          <label>Service Charge (%)</label>
          <input
            type="number"
            defaultValue="5"
          />
        </div>

        <div className={styles.field}>
          <label>Extra Bed Charge</label>
          <input
            type="number"
            defaultValue="800"
          />
        </div>

        <div className={styles.field}>
          <label>Maximum Guests</label>
          <input
            type="number"
            defaultValue="4"
          />
        </div>

        <button>
          Save Changes
        </button>

      </div>
    </div>
  );
}

export default RoomSettings;
import styles from "./AboutSystem.module.css";

function AboutSystem() {
  return (
    <div className={styles.card}>
      <h2>About System</h2>
      <p>System information</p>

      <div className={styles.infoBox}>

        <div className={styles.row}>
          <span>System Name</span>
          <strong>
            Grand Palace Hotel Management
          </strong>
        </div>

        <div className={styles.row}>
          <span>Version</span>
          <strong>1.0.0</strong>
        </div>

        <div className={styles.row}>
          <span>Developed By</span>
          <strong>
            Grand Palace Team
          </strong>
        </div>

        <div className={styles.row}>
          <span>Last Updated</span>
          <strong>
            24 June 2026 · 10:30 AM
          </strong>
        </div>

      </div>
    </div>
  );
}

export default AboutSystem;
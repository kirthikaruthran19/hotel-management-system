import styles from "./RevenueOverview.module.css";

function RevenueOverview() {
  return (
    <div className={styles.revenueCard}>

      <div className={styles.header}>
        <h3>Revenue Overview</h3>

        <select>
          <option>This Month</option>
          <option>Last Month</option>
          <option>This Year</option>
        </select>
      </div>

      {/* Donut Chart Placeholder */}
      <div className={styles.chartWrapper}>

        <div className={styles.chartCircle}>
          <div className={styles.chartCenter}>
            <h2>₹12,45,000</h2>
            <span>Total Revenue</span>
          </div>
        </div>

      </div>

      <div className={styles.legend}>

        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.upi}`}></span>
          <p>UPI</p>
          <strong>₹5,20,000</strong>
        </div>

        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.card}`}></span>
          <p>Card</p>
          <strong>₹3,60,000</strong>
        </div>

        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.bank}`}></span>
          <p>Net Banking</p>
          <strong>₹2,40,000</strong>
        </div>

        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.wallet}`}></span>
          <p>Wallet</p>
          <strong>₹1,25,000</strong>
        </div>

      </div>

    </div>
  );
}

export default RevenueOverview;
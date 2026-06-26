import styles from "./RecentRefunds.module.css";
import { FaUndo, FaEye } from "react-icons/fa";

function RecentRefunds() {
  const refunds = [
    {
      id: "TXN007",
      customer: "Vikram Reddy",
      amount: "₹6,000",
      date: "25 Jun 2026",
      time: "04:10 PM",
    },
    {
      id: "TXN011",
      customer: "Pooja Mehta",
      amount: "₹7,500",
      date: "26 Jun 2026",
      time: "10:20 AM",
    },
  ];

  return (
    <div className={styles.refundsCard}>
      <div className={styles.cardHeader}>
        <h3>Recent Refunds</h3>

        <button className={styles.viewAll}>
          View All
        </button>
      </div>

      <div className={styles.refundList}>
        {refunds.map((refund) => (
          <div key={refund.id} className={styles.refundItem}>
            <div className={styles.refundLeft}>
              <div className={styles.iconBox}>
                <FaUndo />
              </div>

              <div className={styles.refundInfo}>
                <h4>
                  {refund.id}
                </h4>

                <p>{refund.customer}</p>

                <span>
                  Refunded on {refund.date}, {refund.time}
                </span>
              </div>
            </div>

            <div className={styles.amount}>
              {refund.amount}
            </div>
          </div>
        ))}
      </div>

      <button className={styles.refundButton}>
        <FaEye />
        View All Refunds
      </button>
    </div>
  );
}

export default RecentRefunds;
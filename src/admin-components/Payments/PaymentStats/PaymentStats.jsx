import styles from "./PaymentStats.module.css";

import {
  FaRupeeSign,
  FaWallet,
  FaCreditCard,
  FaExchangeAlt,
} from "react-icons/fa";

function PaymentStats() {
  const stats = [
    {
      id: 1,
      title: "Today's Revenue",
      value: "₹42,500",
      growth: "↑ 12.5% from yesterday",
      icon: <FaRupeeSign />,
      cardColor: styles.greenCard,
    },
    {
      id: 2,
      title: "Monthly Revenue",
      value: "₹12,45,000",
      growth: "↑ 18.3% from last month",
      icon: <FaWallet />,
      cardColor: styles.blueCard,
    },
    {
      id: 3,
      title: "Pending Payments",
      value: "₹1,25,000",
      growth: "18 Transactions",
      icon: <FaCreditCard />,
      cardColor: styles.orangeCard,
    },
    {
      id: 4,
      title: "Total Transactions",
      value: "356",
      growth: "This Month",
      icon: <FaExchangeAlt />,
      cardColor: styles.purpleCard,
    },
  ];

  return (
    <div className={styles.statsGrid}>
      {stats.map((item) => (
        <div key={item.id} className={styles.statCard}>
          <div className={`${styles.iconWrapper} ${item.cardColor}`}>
            {item.icon}
          </div>

          <div className={styles.statContent}>
            <h4>{item.title}</h4>
            <h2>{item.value}</h2>
            <p>{item.growth}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PaymentStats;
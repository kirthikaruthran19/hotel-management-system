import styles from "./CustomerStats.module.css";

import {
  FaUsers,
  FaUserPlus,
  FaUserCheck,
  FaCrown,
} from "react-icons/fa";

const stats = [
  {
    id: 1,
    title: "Total Customers",
    value: "356",
    growth: "12.5%",
    icon: <FaUsers />,
  },
  {
    id: 2,
    title: "New Customers",
    value: "45",
    growth: "18.7%",
    icon: <FaUserPlus />,
  },
  {
    id: 3,
    title: "Repeat Customers",
    value: "228",
    growth: "8.3%",
    icon: <FaUserCheck />,
  },
  {
    id: 4,
    title: "VIP Customers",
    value: "28",
    growth: "5.6%",
    icon: <FaCrown />,
  },
];

function CustomerStats() {
  return (
    <div className={styles.statsGrid}>
      {stats.map((item) => (
        <div key={item.id} className={styles.statCard}>
          <div className={styles.iconBox}>
            {item.icon}
          </div>

          <div className={styles.content}>
            <h4>{item.title}</h4>
            <h2>{item.value}</h2>

            <p>
              ↑ {item.growth} from last month
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CustomerStats;
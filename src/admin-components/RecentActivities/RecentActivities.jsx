import styles from "./RecentActivities.module.css";

import {
  MdCalendarMonth,
  MdPayments,
  MdHotel,
  MdCheckCircle,
  MdCancel,
} from "react-icons/md";

const activities = [
  {
    icon: <MdCalendarMonth />,
    title: "New booking received",
    time: "2 min ago",
  },
  {
    icon: <MdPayments />,
    title: "Payment received",
    time: "10 min ago",
  },
  {
    icon: <MdHotel />,
    title: "Room status changed",
    time: "25 min ago",
  },
  {
    icon: <MdCheckCircle />,
    title: "Booking confirmed",
    time: "1 hour ago",
  },
  {
    icon: <MdCancel />,
    title: "Booking cancelled",
    time: "2 hour ago",
  },
];

function RecentActivities() {
  return (
    <div className={styles.card}>

      <div className={styles.header}>
        <h3>Recent Activities</h3>

        <button>
          View All
        </button>
      </div>

      {activities.map((item, index) => (

        <div
          key={index}
          className={styles.activity}
        >
          <div className={styles.icon}>
            {item.icon}
          </div>

          <div className={styles.content}>
            <h4>{item.title}</h4>
            <p>{item.time}</p>
          </div>
        </div>

      ))}

    </div>
  );
}

export default RecentActivities;
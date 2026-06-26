import styles from "./SettingsSidebar.module.css";

import {
  FaHotel,
  FaCog,
  FaBed,
  FaCalendarAlt,
  FaCreditCard,
  FaEnvelope,
  FaBell,
  FaUser,
  FaLock,
} from "react-icons/fa";

const menuItems = [
  {
    icon: <FaHotel />,
    title: "Hotel Information",
    description: "Basic details about hotel",
  },
  {
    icon: <FaCog />,
    title: "General Settings",
    description: "System preferences",
  },
  {
    icon: <FaBed />,
    title: "Room Settings",
    description: "Room pricing & tax",
  },
  {
    icon: <FaCalendarAlt />,
    title: "Booking Settings",
    description: "Booking rules & policies",
  },
  {
    icon: <FaCreditCard />,
    title: "Payment Settings",
    description: "Payment methods & taxes",
  },
  {
    icon: <FaEnvelope />,
    title: "Email Settings",
    description: "Email configuration",
  },
  {
    icon: <FaBell />,
    title: "Notification Settings",
    description: "Alerts & notifications",
  },
  {
    icon: <FaUser />,
    title: "Admin Profile",
    description: "Update admin details",
  },
  {
    icon: <FaLock />,
    title: "Change Password",
    description: "Update password",
  },
];

function SettingsSidebar() {
  return (
    <div className={styles.sidebarCard}>
      <h2 className={styles.heading}>Settings</h2>

      <div className={styles.menuList}>
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`${styles.menuItem} ${
              index === 0 ? styles.active : ""
            }`}
          >
            <div className={styles.icon}>
              {item.icon}
            </div>

            <div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SettingsSidebar;
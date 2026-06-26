import styles from "./CustomerDetails.module.css";

import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaWallet,
  FaHotel,
  FaUserTie,
} from "react-icons/fa";

function CustomerDetails() {
  return (
    <div className={styles.detailsCard}>

      <h3>Customer Details</h3>

      <div className={styles.profileSection}>
        <img
          src="https://i.pravatar.cc/150?img=32"
          alt="Customer"
        />

        <h2>Kirthika</h2>

        <span className={styles.vipBadge}>
          VIP
        </span>

        <p>kirthika@gmail.com</p>

        <p>9876543210</p>

        <div className={styles.location}>
          <FaMapMarkerAlt />
          Chennai, Tamil Nadu
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statBox}>
          <FaHotel />
          <span>Total Bookings</span>
          <h4>5</h4>
        </div>

        <div className={styles.statBox}>
          <FaWallet />
          <span>Total Spent</span>
          <h4>₹25,000</h4>
        </div>

        <div className={styles.statBox}>
          <FaCalendarAlt />
          <span>Last Booking</span>
          <h4>22 Jun 2026</h4>
        </div>

        <div className={styles.statBox}>
          <FaUserTie />
          <span>Member Since</span>
          <h4>12 May 2026</h4>
        </div>
      </div>

      <button className={styles.profileBtn}>
        View Full Profile
      </button>

    </div>
  );
}

export default CustomerDetails;
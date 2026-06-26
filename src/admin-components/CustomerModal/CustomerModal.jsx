import styles from "./CustomerModal.module.css";

import {
  FaTimes,
  FaMapMarkerAlt,
  FaWallet,
  FaCalendarAlt,
  FaHotel,
} from "react-icons/fa";

function CustomerModal({ isOpen, onClose, customer }) {

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>

      <div className={styles.modal}>

        <button
          className={styles.closeBtn}
          onClick={onClose}
        >
          <FaTimes />
        </button>

        <div className={styles.profile}>

          <img
            src={customer.image}
            alt=""
          />

          <h2>{customer.name}</h2>

          <span className={styles.vip}>
            VIP
          </span>

          <p>{customer.email}</p>

          <p>{customer.phone}</p>

          <div className={styles.location}>
            <FaMapMarkerAlt />
            Chennai, Tamil Nadu
          </div>

        </div>

        <div className={styles.statsGrid}>

          <div className={styles.box}>
            <FaHotel />
            <span>Total Bookings</span>
            <h3>{customer.bookings}</h3>
          </div>

          <div className={styles.box}>
            <FaWallet />
            <span>Total Spent</span>
            <h3>{customer.spent}</h3>
          </div>

          <div className={styles.box}>
            <FaCalendarAlt />
            <span>Member Since</span>
            <h3>{customer.memberSince}</h3>
          </div>

        </div>

      </div>

    </div>
  );
}

export default CustomerModal;
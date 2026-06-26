import styles from "./HotelInformation.module.css";
import { FaLock } from "react-icons/fa";

function HotelInformation() {
  return (
    <div className={styles.card}>

      <div className={styles.header}>
        <div>
          <h2>Hotel Information</h2>
          <p>Update your hotel's basic information</p>
        </div>

        <button>
          <FaLock />
          Save Changes
        </button>
      </div>

      <div className={styles.formGrid}>

        <input
          type="text"
          placeholder="Hotel Name"
          defaultValue="Grand Palace Hotel"
        />

        <input
          type="text"
          placeholder="City"
          defaultValue="Chennai"
        />

        <input
          type="email"
          placeholder="Email"
          defaultValue="info@grandpalace.com"
        />

        <input
          type="text"
          placeholder="State"
          defaultValue="Tamil Nadu"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          defaultValue="+91 9876543210"
        />

        <input
          type="text"
          placeholder="Country"
          defaultValue="India"
        />

        <textarea
          rows="4"
          placeholder="Address"
          defaultValue="123 Palace Road, Anna Nagar, Chennai"
        />

        <input
          type="text"
          placeholder="Pincode"
          defaultValue="600040"
        />

      </div>
    </div>
  );
}

export default HotelInformation;
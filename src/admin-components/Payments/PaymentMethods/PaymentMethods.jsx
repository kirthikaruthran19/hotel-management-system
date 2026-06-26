import styles from "./PaymentMethods.module.css";
import {
  FaMobileAlt,
  FaCreditCard,
  FaUniversity,
  FaWallet
} from "react-icons/fa";

function PaymentMethods() {

  const methods = [
    {
      icon: <FaMobileAlt />,
      name: "UPI Payments",
      count: "178 Transactions",
      amount: "₹5,20,000"
    },
    {
      icon: <FaCreditCard />,
      name: "Card Payments",
      count: "96 Transactions",
      amount: "₹3,60,000"
    },
    {
      icon: <FaUniversity />,
      name: "Net Banking",
      count: "62 Transactions",
      amount: "₹2,40,000"
    },
    {
      icon: <FaWallet />,
      name: "Wallet Payments",
      count: "20 Transactions",
      amount: "₹1,25,000"
    }
  ];

  return (
    <div className={styles.methodsCard}>

      <h3>Payment Methods</h3>

      {methods.map((item, index) => (
        <div key={index} className={styles.methodItem}>

          <div className={styles.left}>
            <div className={styles.icon}>
              {item.icon}
            </div>

            <div>
              <h4>{item.name}</h4>
              <p>{item.count}</p>
            </div>
          </div>

          <strong>{item.amount}</strong>

        </div>
      ))}

      <div className={styles.total}>
        <span>Total</span>
        <strong>₹12,45,000</strong>
      </div>

    </div>
  );
}

export default PaymentMethods;
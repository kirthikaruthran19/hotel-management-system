import styles from "./PaymentsTable.module.css";

import {
  FaSearch,
  FaEye,
  FaFilter,
  FaSyncAlt,
} from "react-icons/fa";

const payments = [
  {
    id: "TXN001",
    customer: "Kirthika",
    booking: "BK1001",
    amount: "₹9,000",
    method: "UPI",
    status: "Paid",
    date: "24 Jun 2026",
    time: "11:30 AM",
  },
  {
    id: "TXN002",
    customer: "John Doe",
    booking: "BK1002",
    amount: "₹12,000",
    method: "Card",
    status: "Paid",
    date: "24 Jun 2026",
    time: "11:45 AM",
  },
  {
    id: "TXN003",
    customer: "Arun Kumar",
    booking: "BK1003",
    amount: "₹15,000",
    method: "Net Banking",
    status: "Pending",
    date: "24 Jun 2026",
    time: "12:15 PM",
  },
  {
    id: "TXN004",
    customer: "Priya Sharma",
    booking: "BK1004",
    amount: "₹7,500",
    method: "UPI",
    status: "Paid",
    date: "25 Jun 2026",
    time: "09:20 AM",
  },
  {
    id: "TXN005",
    customer: "Rahul Verma",
    booking: "BK1005",
    amount: "₹18,000",
    method: "Debit Card",
    status: "Refunded",
    date: "25 Jun 2026",
    time: "02:30 PM",
  },
];

function PaymentsTable() {
  return (
    <div className={styles.tableCard}>

      {/* Toolbar */}

      <div className={styles.tableToolbar}>

        <div className={styles.statusFilters}>
          <button className={styles.activeBtn}>All</button>
          <button className={styles.paidBtn}>Paid</button>
          <button className={styles.pendingBtn}>Pending</button>
          <button className={styles.refundBtn}>Refunded</button>
          <button className={styles.failedBtn}>Failed</button>
        </div>

        <div className={styles.toolbarRight}>

          <div className={styles.searchBox}>
            <FaSearch />
            <input
              type="text"
              placeholder="Search payments..."
            />
          </div>

          <button className={styles.actionBtn}>
            <FaFilter />
            Filter
          </button>

          <button className={styles.actionBtn}>
            <FaSyncAlt />
            Reset
          </button>

        </div>

      </div>

      {/* Table */}

      <div className={styles.tableWrapper}>
        <table>

          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Customer</th>
              <th>Booking ID</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Date & Time</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {payments.map((item) => (
              <tr key={item.id}>

                <td>{item.id}</td>

                <td>{item.customer}</td>

                <td>{item.booking}</td>

                <td>{item.amount}</td>

                <td>{item.method}</td>

                <td>
                  <span
                    className={
                      item.status === "Paid"
                        ? styles.paid
                        : item.status === "Pending"
                        ? styles.pending
                        : styles.refunded
                    }
                  >
                    {item.status}
                  </span>
                </td>

                <td>
                  {item.date}
                  <br />
                  {item.time}
                </td>

                <td>
                  <button className={styles.viewBtn}>
                    <FaEye />
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>
      </div>

      {/* Footer */}

      <div className={styles.tableFooter}>

        <p>
          Showing 1 to 5 of 356 transactions
        </p>

        <div className={styles.pagination}>
          <button>1</button>
          <button>2</button>
          <button>3</button>
          <button>...</button>
          <button>36</button>
        </div>

      </div>

    </div>
  );
}

export default PaymentsTable;
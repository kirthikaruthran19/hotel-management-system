import styles from "./RecentBookings.module.css";

const bookings = [
  {
    id: "BK1001",
    customer: "Kirthika",
    room: 101,
    status: "Pending",
    amount: "₹4,500",
  },
  {
    id: "BK1002",
    customer: "John Doe",
    room: 205,
    status: "Confirmed",
    amount: "₹9,000",
  },
  {
    id: "BK1003",
    customer: "Arun Kumar",
    room: 302,
    status: "Checked In",
    amount: "₹12,000",
  },
  {
    id: "BK1004",
    customer: "Priya",
    room: 405,
    status: "Confirmed",
    amount: "₹15,000",
  },
  {
    id: "BK1005",
    customer: "Rahul",
    room: 502,
    status: "Pending",
    amount: "₹8,500",
  },
];

function RecentBookings() {
  return (
    <section className={styles.recentBookings}>
      <div className={styles.header}>
        <h2 className={styles.title}>Recent Bookings</h2>

        <button className={styles.viewAllBtn}>
          View All Bookings
        </button>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.bookingsTable}>
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Room No</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.customer}</td>
                <td>{booking.room}</td>

                <td>
                  <span
                    className={`${styles.statusBadge} ${
                      booking.status === "Pending"
                        ? styles.pending
                        : booking.status === "Confirmed"
                        ? styles.confirmed
                        : styles.checkedIn
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td>{booking.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentBookings;
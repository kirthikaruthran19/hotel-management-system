import styles from "./BookingStatus.module.css";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "Pending", value: 18, color: "#fbbf24" },
  { name: "Confirmed", value: 230, color: "#22c55e" },
  { name: "Checked In", value: 28, color: "#3b82f6" },
  { name: "Checked Out", value: 42, color: "#8b5cf6" },
  { name: "Cancelled", value: 10, color: "#ef4444" },
];

function BookingStatus() {

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className={styles.card}>

      <div className={styles.header}>
        <h3>Bookings by Status</h3>

        <select>
          <option>This Month</option>
        </select>
      </div>

      <div className={styles.content}>

        <div className={styles.chartBox}>

          <ResponsiveContainer
            width="100%"
            height={250}
          >
            <PieChart>

              <Pie
                data={data}
                innerRadius={70}
                outerRadius={100}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.color}
                  />
                ))}
              </Pie>

              <Tooltip />

            </PieChart>
          </ResponsiveContainer>

          <div className={styles.centerText}>
            <h2>{total}</h2>
            <p>Total</p>
          </div>

        </div>

        <div className={styles.legend}>

          {data.map((item) => (

            <div
              key={item.name}
              className={styles.legendItem}
            >
              <div>
                <span
                  className={styles.dot}
                  style={{
                    background: item.color,
                  }}
                />

                {item.name}
              </div>

              <span>{item.value}</span>
            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default BookingStatus;
import styles from "./RevenueChart.module.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

function RevenueChart() {
  const data = {
    labels: [
      "1 Jun",
      "5 Jun",
      "10 Jun",
      "15 Jun",
      "20 Jun",
      "25 Jun",
      "30 Jun",
    ],

    datasets: [
      {
        label: "Revenue",
        data: [
          5000,
          26000,
          35000,
          55000,
          45000,
          71000,
          50000,
        ],

        borderColor: "#d4af37",

        backgroundColor: (context) => {
          const chart = context.chart;

          const { ctx, chartArea } = chart;

          if (!chartArea) return null;

          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );

          gradient.addColorStop(
            0,
            "rgba(212,175,55,0.45)"
          );

          gradient.addColorStop(
            1,
            "rgba(212,175,55,0)"
          );

          return gradient;
        },

        fill: true,

        tension: 0.4,

        pointRadius: 0,

        pointHoverRadius: 6,

        pointBackgroundColor: "#d4af37",

        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#111827",
        titleColor: "#fff",
        bodyColor: "#fff",
      },
    },

    scales: {
      x: {
        ticks: {
          color: "#9ca3af",
        },

        grid: {
          color: "rgba(255,255,255,0.06)",
        },
      },

      y: {
        ticks: {
          color: "#9ca3af",
        },

        grid: {
          color: "rgba(255,255,255,0.06)",
        },
      },
    },
  };

  return (
    <div className={styles.chartCard}>
      <div className={styles.header}>
        <h3>Revenue Overview</h3>

        <select>
          <option>This Month</option>
          <option>Last Month</option>
          <option>This Year</option>
        </select>
      </div>

      <div className={styles.chartWrapper}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default RevenueChart;
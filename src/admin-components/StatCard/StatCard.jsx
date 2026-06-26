import styles from "./StatCard.module.css";

function StatCard({
  icon,
  title,
  value,
  change,
  color,
}) {
  return (
    <div className={styles.card}>

      <div
        className={styles.iconWrapper}
        style={{
          backgroundColor: `${color}20`,
          borderColor: `${color}40`,
        }}
      >
        {icon}
      </div>

      <div className={styles.content}>

        <h4>{title}</h4>

        <h2>{value}</h2>

        <p
          style={{
            color,
          }}
        >
          {change}
        </p>

      </div>

    </div>
  );
}

export default StatCard;
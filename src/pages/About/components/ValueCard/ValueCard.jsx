import "./ValueCard.css";

function ValueCard({ icon, title, description }) {
  return (
    <div className="about-value-card">
      <div className="about-value-icon">
        {icon}
      </div>

      <h3 className="about-value-title">
        {title}
      </h3>

      <p className="about-value-description">
        {description}
      </p>
    </div>
  );
}

export default ValueCard;
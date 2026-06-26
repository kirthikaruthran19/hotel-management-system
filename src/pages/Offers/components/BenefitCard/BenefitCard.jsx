import "./BenefitCard.css";

function BenefitCard({ icon, title, description }) {
  return (
    <div className="benefit-card">
      <div className="benefit-card-icon">
        {icon}
      </div>

      <h3 className="benefit-card-title">
        {title}
      </h3>

      <p className="benefit-card-description">
        {description}
      </p>
    </div>
  );
}

export default BenefitCard;
import "./OfferCard.css";
import { useNavigate } from "react-router-dom";
function OfferCard({ image, discount, title, features }) {
  const navigate = useNavigate();
  return (
    <div className="offer-card">
      <div className="offer-card-image-wrapper">
        <img
          src={image}
          alt={title}
          className="offer-card-image"
        />

        <div className="offer-card-discount">
          {discount}
        </div>
      </div>

      <div className="offer-card-content">
        <h3 className="offer-card-title">
          {title}
        </h3>

        <ul className="offer-card-features">
          {features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>

        <button
  className="offer-card-btn"
  onClick={() => navigate("/rooms")}
>
  BOOK NOW →
</button>
      </div>
    </div>
  );
}

export default OfferCard;
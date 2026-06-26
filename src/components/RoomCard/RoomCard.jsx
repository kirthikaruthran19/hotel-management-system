import "./RoomCard.css";
import {
  FaHeart,
  FaUsers,
  FaBed,
  FaExpandArrowsAlt,
  FaStar,
} from "react-icons/fa";

function RoomCard({
  room,
  onViewDetails,
  onBookNow,
  onWishlist,
  isWishlisted,
}) {
  return (
    <article className="gp-room-card">

      {/* =========================
          Room Image
      ========================== */}

      <div className="gp-room-image-wrapper">

        <img
          src={room.image}
          alt={room.name}
          className="gp-room-image"
          loading="lazy"
        />

        <span className="gp-room-category">
          {room.category}
        </span>

        <button
          type="button"
          className={`gp-room-wishlist ${
            isWishlisted ? "active" : ""
          }`}
          onClick={() => onWishlist(room.id)}
          aria-label={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          <FaHeart />
        </button>

      </div>

      {/* =========================
          Content
      ========================== */}

      <div className="gp-room-content">

        {/* Rating */}

        <div className="gp-room-rating">

          <FaStar />

          <span>{room.rating.toFixed(1)}</span>

        </div>

        {/* Title */}

        <h3 className="gp-room-title">
          {room.name}
        </h3>

        {/* Description */}

        <p className="gp-room-description">
          {room.description}
        </p>

        {/* Features */}

        <div className="gp-room-features">

          <div className="gp-room-feature">

            <FaUsers />

            <span>
              {room.guests} Guest
              {room.guests > 1 ? "s" : ""}
            </span>

          </div>

          <div className="gp-room-feature">

            <FaBed />

            <span>
              {room.beds} Bed
              {room.beds > 1 ? "s" : ""}
            </span>

          </div>

          <div className="gp-room-feature">

            <FaExpandArrowsAlt />

            <span>{room.size}</span>

          </div>

        </div>

        {/* Amenities */}

        <div className="gp-room-amenities">

          {room.amenities
            .slice(0, 4)
            .map((item, index) => (
              <span
                key={index}
                className="gp-room-amenity"
              >
                {item}
              </span>
            ))}

        </div>

        {/* Footer */}

        <div className="gp-room-footer">

          <div className="gp-room-price">

            <span className="gp-room-price-label">
              Starting From
            </span>

            <h4 className="gp-room-price-value">

              ₹{room.price.toLocaleString()}

              <small>/night</small>

            </h4>

          </div>

          <div className="gp-room-buttons">

            <button
              type="button"
              className="gp-room-details-btn"
              onClick={() => onViewDetails(room)}
            >
              View Details
            </button>

            <button
              type="button"
              className="gp-room-book-btn"
              onClick={() => onBookNow(room)}
            >
              Book Now
            </button>

          </div>

        </div>

      </div>

    </article>
  );
}

export default RoomCard;
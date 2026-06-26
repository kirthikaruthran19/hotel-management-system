import "./RoomDetailsModal.css";
import {
  FaTimes,
  FaStar,
  FaUsers,
  FaBed,
  FaExpandArrowsAlt,
  FaWifi,
  FaTv,
  FaCoffee
} from "react-icons/fa";

function RoomDetailsModal({
  room,
  isOpen,
  onClose,
  onBookNow
}) {

  if (!isOpen || !room) return null;

  return (
    <div className="modal-overlay">

      <div className="room-modal">

        {/* Close Button */}

        <button
          className="close-btn"
          onClick={onClose}
        >
          <FaTimes />
        </button>

        {/* Image */}

        <div className="modal-image">

          <img
            src={room.image}
            alt={room.name}
          />

          <span className="modal-category">
            {room.category}
          </span>

        </div>

        {/* Content */}

        <div className="modal-content">

          <div className="modal-rating">

            <FaStar />

            <span>{room.rating}</span>

          </div>

          <h2>{room.name}</h2>

          <p className="modal-description">
            {room.description}
          </p>

          {/* Features */}

          <div className="modal-features">

            <div>
              <FaUsers />
              <span>
                {room.guests} Guests
              </span>
            </div>

            <div>
              <FaBed />
              <span>
                {room.beds} Beds
              </span>
            </div>

            <div>
              <FaExpandArrowsAlt />
              <span>
                {room.size}
              </span>
            </div>

          </div>

          {/* Amenities */}

          <div className="modal-amenities">

            <h3>Amenities</h3>

            <div className="amenities-grid">

              <div>
                <FaWifi />
                Free WiFi
              </div>

              <div>
                <FaTv />
                Smart TV
              </div>

              <div>
                <FaCoffee />
                Breakfast
              </div>

              <div>
                Room Service
              </div>

              <div>
                Mini Bar
              </div>

              <div>
                Air Conditioning
              </div>

            </div>

          </div>

          {/* Price */}

          <div className="modal-footer">

            <div>

              <span className="price-label">
                Starting From
              </span>

              <h3 className="modal-price">
                ₹{room.price.toLocaleString()}
                <small>/night</small>
              </h3>

            </div>

            <button
              className="book-now-btn"
              onClick={() =>
                onBookNow(room)
              }
            >
              Book Now
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RoomDetailsModal;
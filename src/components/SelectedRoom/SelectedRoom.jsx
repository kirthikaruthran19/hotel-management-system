import "./SelectedRoom.css";
import { FaStar, FaUsers, FaBed, FaExpandArrowsAlt } from "react-icons/fa";

function SelectedRoom({ room }) {
    if (!room) return null;

    return (
        <section className="selected-room-section">

            <div className="selected-room-container">

                <div className="selected-room-image-wrapper">
                    <img
                        src={room.image}
                        alt={room.name}
                        className="selected-room-image"
                    />
                </div>

                <div className="selected-room-content">

                    <span className="selected-room-badge">
                        Selected Room
                    </span>

                    <h2 className="selected-room-title">
                        {room.name}
                    </h2>

                    <div className="selected-room-rating">

                        <FaStar className="selected-room-star" />

                        <span>{room.rating}</span>

                    </div>

                    <p className="selected-room-description">
                        {room.description}
                    </p>

                    <div className="selected-room-features">

                        <div className="selected-room-feature">
                            <FaUsers />
                            <span>{room.guests} Guests</span>
                        </div>

                        <div className="selected-room-feature">
                            <FaExpandArrowsAlt />
                            <span>{room.size}</span>
                        </div>

                        <div className="selected-room-feature">
                            <FaBed />
                            <span>{room.bed}</span>
                        </div>

                    </div>

                    <div className="selected-room-price">

                        ₹{room.price}

                        <span className="selected-room-price-night">
                            / night
                        </span>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default SelectedRoom;
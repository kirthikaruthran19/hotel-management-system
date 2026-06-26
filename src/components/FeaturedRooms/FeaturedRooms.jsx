import "./FeaturedRooms.css";
import { useNavigate } from "react-router-dom";
import {
    FaWifi,
    FaBed,
    FaUsers,
    FaStar,
    FaConciergeBell
} from "react-icons/fa";

import singleRoom from "../../assets/images/rooms/single-room.jpg";
import doubleRoom from "../../assets/images/rooms/double-room.jpg";
import deluxeRoom from "../../assets/images/rooms/deluxe-room.jpg";

const rooms = [
    {
        id: 1,
        badge: "BEST SELLER",
        image: singleRoom,
        title: "Single Room",
        desc: "Comfortable and cozy rooms perfect for solo travelers.",
        price: "₹2,500",
        guests: "2 Guests",
        bed: "King Bed",
        size: "350 Sq.ft",
        rating: "4.9",
    },
    {
        id: 2,
        badge: "POPULAR",
        image: doubleRoom,
        title: "Double Room",
        desc: "Spacious rooms with modern amenities for a pleasant stay.",
        price: "₹3,500",
        guests: "4 Guests",
        bed: "Double Bed",
        size: "450 Sq.ft",
        rating: "4.8",
    },
    {
        id: 3,
        badge: "PREMIUM",
        image: deluxeRoom,
        title: "Deluxe Room",
        desc: "Luxury redefined with elegant space and premium services.",
        price: "₹5,000",
        guests: "6 Guests",
        bed: "Luxury Suite",
        size: "650 Sq.ft",
        rating: "5.0",
    },
];

function FeaturedRooms() {
    const navigate = useNavigate();
    return (
        <section className="featured-rooms">
            <div className="section-header">
                <span>DISCOVER OUR BEST</span>
                <h2>Featured Rooms</h2>
                <div className="divider"></div>
            </div>

            <div className="rooms-grid">
                {rooms.map((room) => (
                    <div className="room-card" key={room.id}>
                        <div className="room-image">
                            <img src={room.image} alt={room.title} />
                            <span className="room-badge">{room.badge}</span>
                        </div>

                        <div className="room-content">

                            <div className="room-top">
                                <h3>{room.title}</h3>

                                <div className="room-rating">
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <span>{room.rating}</span>
                                </div>
                            </div>

                            <p>{room.desc}</p>

                            <div className="room-features">

                                <div className="feature">
                                    <FaUsers className="feature-icon" />
                                    <span>{room.guests}</span>
                                </div>

                                <div className="feature">
                                    <FaBed className="feature-icon" />
                                    <span>{room.bed}</span>
                                </div>

                                <div className="feature">
                                    <FaConciergeBell className="feature-icon" />
                                    <span>24/7 Room Service</span>
                                </div>

                                <div className="feature">
                                    <FaWifi className="feature-icon" />
                                    <span>Free WiFi</span>
                                </div>




                            </div>

                            <div className="room-footer1">

                                <div className="price-section1">
                                    <h4>{room.price}</h4>
                                    <span>Per Night</span>
                                </div>

                                <button
                                    className="book-btn"
                                    onClick={() =>
                                        navigate("/booking", {
                                            state: {
                                                room,
                                            },
                                        })
                                    }
                                >
                                    Book Now →
                                </button>
                            </div>

                        </div>
                    </div>
                ))}
            </div>

            <div className="view-btn">
                <button onClick={() => navigate("/rooms")}>
                    View All Rooms →
                </button>
            </div>
        </section>
    );
}

export default FeaturedRooms;
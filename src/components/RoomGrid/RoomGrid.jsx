import "./RoomGrid.css";
import { useState } from "react";

import RoomCard from "../RoomCard/RoomCard";

function RoomGrid({
  rooms = [],
  onViewDetails,
  onBookNow,
}) {

  const [wishlist, setWishlist] = useState([]);

  // ==========================
  // Wishlist Toggle
  // ==========================

  const handleWishlist = (roomId) => {

    setWishlist((prevWishlist) =>

      prevWishlist.includes(roomId)
        ? prevWishlist.filter((id) => id !== roomId)
        : [...prevWishlist, roomId]

    );

  };

  return (

    <div className="room-grid-wrapper">

      <div className="room-grid">

        {rooms.length > 0 ? (

          rooms.map((room) => (

            <RoomCard
              key={room.id}
              room={room}
              onViewDetails={onViewDetails}
              onBookNow={onBookNow}
              onWishlist={handleWishlist}
              isWishlisted={wishlist.includes(room.id)}
            />

          ))

        ) : (

          <div className="room-grid-empty">

            <h2>No Rooms Found</h2>

            <p>
              Try changing your search or filter options.
            </p>

          </div>

        )}

      </div>

    </div>

  );
}

export default RoomGrid;
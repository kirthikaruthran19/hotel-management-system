import "./Rooms.css";
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import roomsBg from "../../assets/images/rooms/rooms-bg.jpg";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import RoomsHero from "../../components/RoomsHero/RoomsHero";
import RoomSearchBar from "../../components/RoomSearchBar/RoomSearchBar";
import RoomFilters from "../../components/RoomFilters/RoomFilters";
import RoomToolbar from "../../components/RoomToolbar/RoomToolbar";
import RoomGrid from "../../components/RoomGrid/RoomGrid";
import RoomDetailsModal from "../../components/RoomDetailsModal/RoomDetailsModal";

import { roomsData } from "../../data/roomsData";

function Rooms() {

  /* =========================================
     ROOM LIST
  ========================================= */

  const [rooms, setRooms] = useState(() => {

  const storedRooms =
    JSON.parse(localStorage.getItem("hotelRooms")) || [];

  return [...roomsData, ...storedRooms];

});
  /* =========================================
     FILTER STATE
  ========================================= */

  const [filters, setFilters] = useState({

    search: "",

    roomType: "All",

    maxPrice: 20000,

    guests: "Any",

    rating: "Any",

    amenities: [],

    availability: []

  });

  /* =========================================
     TOOLBAR
  ========================================= */

  const [sortBy, setSortBy] =
    useState("Popularity");

  const [viewMode, setViewMode] =
    useState("grid");

  const [currentPage, setCurrentPage] =
    useState(1);

  /* =========================================
     ROOM DETAILS MODAL
  ========================================= */
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] =
    useState(null);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  /* =========================================
     VIEW DETAILS
  ========================================= */

  const handleViewDetails = (room) => {

    setSelectedRoom(room);

    setIsModalOpen(true);

  };

  /* =========================================
     CLOSE MODAL
  ========================================= */

  const handleCloseModal = () => {

    setSelectedRoom(null);

    setIsModalOpen(false);

  };

  /* =========================================
     BOOK NOW
  ========================================= */

  const handleBookNow = (room) => {

    navigate("/booking", {
      state: { room },
    });

  };

  /* =========================================
     FILTER ROOMS
  ========================================= */

  const filteredRooms = useMemo(() => {

    return rooms.filter((room) => {

      /* Search */

      const matchesSearch =
        room.name
          .toLowerCase()
          .includes(filters.search.toLowerCase());

      /* Room Type */

      const matchesType =
        filters.roomType === "All" ||
        room.category === filters.roomType;

      /* Price */

      const matchesPrice =
        room.price <= filters.maxPrice;

      /* Guests */

      const matchesGuests =
        filters.guests === "Any" ||
        room.guests >= Number(filters.guests);

      /* Rating */

      const matchesRating =
        filters.rating === "Any" ||
        room.rating >= Number(filters.rating);

      /* Amenities */

      const matchesAmenities =
        filters.amenities.length === 0 ||
        filters.amenities.every((item) =>
          room.amenities.includes(item)
        );

      return (

        matchesSearch &&
        matchesType &&
        matchesPrice &&
        matchesGuests &&
        matchesRating &&
        matchesAmenities

      );

    });

  }, [rooms, filters]);
  return (

    <div
      className="rooms-page"
      style={{
        backgroundImage: `url(${roomsBg})`,
      }}
    >

      <Navbar />

      {/* HERO */}

      <RoomsHero />

      {/* SEARCH */}

      <RoomSearchBar
        filters={filters}
        setFilters={setFilters}
      />

      {/* CONTENT */}

      <div className="rooms-content-wrapper">

        {/* FILTERS */}

        <RoomFilters
          filters={filters}
          setFilters={setFilters}
        />

        {/* RIGHT SIDE */}

        <div className="rooms-main-content">

          <RoomToolbar
            totalRooms={filteredRooms.length}
            sortBy={sortBy}
            setSortBy={setSortBy}
            viewMode={viewMode}
            setViewMode={setViewMode}
          />

          <RoomGrid
            rooms={filteredRooms}
            onViewDetails={handleViewDetails}
            onBookNow={handleBookNow}
          />

        </div>

      </div>

      {/* MODAL */}

      <RoomDetailsModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onBookNow={handleBookNow}
      />

      <Footer />

    </div>

  );

}

export default Rooms;
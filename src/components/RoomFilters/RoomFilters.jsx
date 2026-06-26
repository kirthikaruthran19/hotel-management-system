import "./RoomFilters.css";
import {
  FaSlidersH,
  FaRedo,
  FaWifi,
  FaSnowflake,
  FaTv,
  FaCoffee,
  FaConciergeBell,
  FaGlassMartiniAlt,
  FaUsers,
} from "react-icons/fa";

function RoomFilters({ filters, setFilters }) {

  /* ==========================
     Update Simple Filters
  ========================== */

  const updateFilter = (key, value) => {

    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));

  };

  /* ==========================
     Toggle Amenities
  ========================== */

  const toggleAmenity = (amenity) => {

    setFilters((prev) => {

      const exists = prev.amenities.includes(amenity);

      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((item) => item !== amenity)
          : [...prev.amenities, amenity],
      };

    });

  };

  /* ==========================
     Clear Filters
  ========================== */

  const clearFilters = () => {

    setFilters({
      search: "",
      roomType: "All",
      maxPrice: 20000,
      guests: "Any",
      rating: "Any",
      amenities: [],
      availability: [],
    });

  };

  return (

    <aside className="room-filters">

      {/* Header */}

      <div className="filter-header">

        <div>

          <p className="filter-subtitle">
            Search Options
          </p>

          <h3>Filter Rooms</h3>

        </div>

        <div className="filter-icon">
          <FaSlidersH />
        </div>

      </div>

      {/* ==========================
          Room Type
      ========================== */}

      <div className="filter-section">

        <h4>Room Type</h4>

        <label className="filter-option">

          <input
            type="radio"
            name="roomType"
            checked={filters.roomType === "All"}
            onChange={() =>
              updateFilter("roomType", "All")
            }
          />

          <span>All Rooms</span>

        </label>

        <label className="filter-option">

          <input
            type="radio"
            name="roomType"
            checked={filters.roomType === "Single"}
            onChange={() =>
              updateFilter("roomType", "Single")
            }
          />

          <span>Single Room</span>

        </label>

        <label className="filter-option">

          <input
            type="radio"
            name="roomType"
            checked={filters.roomType === "Double"}
            onChange={() =>
              updateFilter("roomType", "Double")
            }
          />

          <span>Double Room</span>

        </label>

        <label className="filter-option">

          <input
            type="radio"
            name="roomType"
            checked={filters.roomType === "Deluxe"}
            onChange={() =>
              updateFilter("roomType", "Deluxe")
            }
          />

          <span>Deluxe Room</span>

        </label>

        <label className="filter-option">

          <input
            type="radio"
            name="roomType"
            checked={filters.roomType === "Premium Deluxe"}
            onChange={() =>
              updateFilter("roomType", "Premium Deluxe")
            }
          />

          <span>Premium Deluxe</span>

        </label>

        <label className="filter-option">

          <input
            type="radio"
            name="roomType"
            checked={filters.roomType === "Executive Suite"}
            onChange={() =>
              updateFilter("roomType", "Executive Suite")
            }
          />

          <span>Executive Suite</span>

        </label>

      </div>

      {/* ==========================
          Price
      ========================== */}

      <div className="filter-section">

        <h4>Price Range</h4>

        <input
          type="range"
          min="1000"
          max="20000"
          step="500"
          value={filters.maxPrice}
          onChange={(e) =>
            updateFilter(
              "maxPrice",
              Number(e.target.value)
            )
          }
          className="price-slider"
        />

        <div className="price-values">

          <span>₹1,000</span>

          <strong>
            ₹{filters.maxPrice.toLocaleString()}
          </strong>

        </div>

      </div>

      {/* ==========================
          Guests
      ========================== */}

      <div className="filter-section">

        <h4>

          <FaUsers />

          Guests

        </h4>

        <select
          className="filter-select"
          value={filters.guests}
          onChange={(e) =>
            updateFilter(
              "guests",
              e.target.value
            )
          }
        >

          <option value="Any">
            Any
          </option>

          <option value="1">
            1 Guest
          </option>

          <option value="2">
            2 Guests
          </option>

          <option value="3">
            3 Guests
          </option>

          <option value="4">
            4 Guests
          </option>

          <option value="5">
            5+ Guests
          </option>

        </select>

      </div>
            {/* ==========================
          Amenities
      ========================== */}

      <div className="filter-section">

        <h4>Amenities</h4>

        {[
          ["WiFi", <FaWifi />],
          ["AC", <FaSnowflake />],
          ["TV", <FaTv />],
          ["Breakfast", <FaCoffee />],
          ["Mini Bar", <FaGlassMartiniAlt />],
          ["Room Service", <FaConciergeBell />],
        ].map(([name, icon]) => (

          <label
            key={name}
            className="filter-option"
          >

            <input
              type="checkbox"
              checked={filters.amenities.includes(name)}
              onChange={() => toggleAmenity(name)}
            />

            {icon}

            <span>{name}</span>

          </label>

        ))}

      </div>

      {/* ==========================
          Availability
      ========================== */}

      <div className="filter-section">

        <h4>Availability</h4>

        <label className="filter-option">

          <input
            type="checkbox"
            checked={filters.availability.includes("Available")}
            onChange={() => {

              const exists =
                filters.availability.includes("Available");

              updateFilter(
                "availability",
                exists
                  ? []
                  : ["Available"]
              );

            }}
          />

          <span>Available Today</span>

        </label>

      </div>

      {/* ==========================
          Rating
      ========================== */}

      <div className="filter-section">

        <h4>Guest Rating</h4>

        <select
          className="filter-select"
          value={filters.rating}
          onChange={(e) =>
            updateFilter("rating", e.target.value)
          }
        >

          <option value="Any">
            Any Rating
          </option>

          <option value="5">
            ★★★★★ (5)
          </option>

          <option value="4.5">
            ★★★★☆ & Above
          </option>

          <option value="4">
            ★★★☆☆ & Above
          </option>

        </select>

      </div>

      {/* ==========================
          Clear Filters
      ========================== */}

      <button
        className="clear-filters-btn"
        onClick={clearFilters}
        type="button"
      >

        <FaRedo />

        <span>Clear Filters</span>

      </button>

    </aside>

  );

}

export default RoomFilters;
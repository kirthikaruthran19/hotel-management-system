import "./RoomSearchBar.css";

import {
  FaSearch,
  FaCalendarAlt,
  FaUserFriends
} from "react-icons/fa";

function RoomSearchBar({

  filters,

  setFilters

}) {

  /* =====================================
     UPDATE FILTER
  ===================================== */

  const updateFilter = (

    key,

    value

  ) => {

    setFilters((prev) => ({

      ...prev,

      [key]: value

    }));

  };

  return (

    <section className="room-search-bar">

      <div className="search-container">

        {/* ==========================
            SEARCH ROOM
        ========================== */}

        <div className="search-field">

          <label>

            Search Room

          </label>

          <div className="input-box">

            <input

              type="text"

              placeholder="Search by room name..."

              value={filters.search}

              onChange={(e) =>

                updateFilter(

                  "search",

                  e.target.value

                )

              }

            />

            <FaSearch className="field-icon" />

          </div>

        </div>

        {/* ==========================
            CHECK IN
        ========================== */}

        <div className="search-field">

          <label>

            Check In

          </label>

          <div className="input-box">

            <FaCalendarAlt className="field-icon" />

            <input

              type="date"

              value={filters.checkIn || ""}

              onChange={(e) =>

                updateFilter(

                  "checkIn",

                  e.target.value

                )

              }

            />

          </div>

        </div>

        {/* ==========================
            CHECK OUT
        ========================== */}

        <div className="search-field">

          <label>

            Check Out

          </label>

          <div className="input-box">

            <FaCalendarAlt className="field-icon" />

            <input

              type="date"

              value={filters.checkOut || ""}

              onChange={(e) =>

                updateFilter(

                  "checkOut",

                  e.target.value

                )

              }

            />

          </div>

        </div>
                {/* ==========================
            GUESTS
        ========================== */}

        <div className="search-field">

          <label>
            Guests
          </label>

          <div className="input-box">

            <FaUserFriends className="field-icon" />

            <select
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

        </div>

        {/* ==========================
            SEARCH BUTTON
        ========================== */}

        <div className="search-field search-btn-field">

          <label className="search-btn-label"></label>

          <button
            type="button"
            className="search-btn"
          >
            Search Rooms
          </button>

        </div>

      </div>

    </section>

  );

}

export default RoomSearchBar;
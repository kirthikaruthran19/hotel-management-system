import "./RoomToolbar.css";
import {
  FaThLarge,
  FaListUl,
  FaSortAmountDown
} from "react-icons/fa";

function RoomToolbar({
  totalRooms = 6,
  sortBy = "Popularity",
  setSortBy = () => {},
  viewMode = "grid",
  setViewMode = () => {}
}) {
  return (
    <div className="room-toolbar">

      {/* Left Side */}

      <div className="toolbar-info">
        Showing <span>{totalRooms}</span> Rooms
      </div>

      {/* Right Side */}

      <div className="toolbar-actions">

        {/* Sort */}

        <div className="sort-box">

          <FaSortAmountDown className="toolbar-icon" />

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
          >
            <option>Popularity</option>
            <option>Price Low to High</option>
            <option>Price High to Low</option>
            <option>Rating</option>
          </select>

        </div>

        {/* Grid/List */}

        <div className="view-toggle">

          <button
            className={
              viewMode === "grid"
                ? "active"
                : ""
            }
            onClick={() =>
              setViewMode("grid")
            }
          >
            <FaThLarge />
          </button>

          <button
            className={
              viewMode === "list"
                ? "active"
                : ""
            }
            onClick={() =>
              setViewMode("list")
            }
          >
            <FaListUl />
          </button>

        </div>

      </div>

    </div>
  );
}

export default RoomToolbar;
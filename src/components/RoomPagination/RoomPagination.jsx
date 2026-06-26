import "./RoomPagination.css";
import {
  FaChevronLeft,
  FaChevronRight
} from "react-icons/fa";

function RoomPagination({
  currentPage = 1,
  totalPages = 3,
  onPageChange = () => {}
}) {

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="room-pagination">

      {/* Previous */}

      <button
        className="pagination-btn"
        disabled={currentPage === 1}
        onClick={() =>
          onPageChange(currentPage - 1)
        }
      >
        <FaChevronLeft />
      </button>

      {/* Page Numbers */}

      {pages.map((page) => (
        <button
          key={page}
          className={`pagination-btn ${
            currentPage === page
              ? "active"
              : ""
          }`}
          onClick={() =>
            onPageChange(page)
          }
        >
          {page}
        </button>
      ))}

      {/* Next */}

      <button
        className="pagination-btn"
        disabled={
          currentPage === totalPages
        }
        onClick={() =>
          onPageChange(currentPage + 1)
        }
      >
        <FaChevronRight />
      </button>

    </div>
  );
}

export default RoomPagination;
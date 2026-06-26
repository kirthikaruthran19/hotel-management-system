import "./BookingFilters.css";
import { FaSearch } from "react-icons/fa";

function BookingFilters({
    search,
    setSearch,
    filter,
    setFilter,
    sort,
    setSort,
}) {
  
  return (
    <section className="booking-filters">
      <div className="booking-search-box">
        <FaSearch />

        <input
    type="text"
    placeholder="Search Booking ID or Room Name"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>
      </div>

     <select
    className="booking-filter-select"
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
>
        <option>All Bookings</option>
        <option>Upcoming</option>
        <option>Completed</option>
        <option>Cancelled</option>
      </select>

      <select
    className="booking-sort-select"
    value={sort}
    onChange={(e) => setSort(e.target.value)}
>
        <option>Newest First</option>
        <option>Oldest First</option>
        <option>Highest Amount</option>
        <option>Lowest Amount</option>
      </select>
    </section>
  );
}

export default BookingFilters;
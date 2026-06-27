import "./MyBookings.css";
import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import BookingHero from "../../components/MyBookings/BookingHero/BookingHero";
import BookingStats from "../../components/MyBookings/BookingStats/BookingStats";
import BookingFilters from "../../components/MyBookings/BookingFilters/BookingFilters";
import BookingTabs from "../../components/MyBookings/BookingTabs/BookingTabs";
import BookingList from "../../components/MyBookings/BookingList/BookingList";

function MyBookings() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Bookings");
  const [sort, setSort] = useState("Newest First");
  const [bookings, setBookings] = useState([]);
  useEffect(() => {

    const storedBookings =
      JSON.parse(localStorage.getItem("hotelBookings")) || [];

    const formattedBookings = storedBookings.map((booking) => {

      const roomPrice =
        booking.room?.price ??
        booking.room?.pricePerNight ??
        0;

      return {

        id: booking.bookingId,

        roomName:
          booking.room?.name ||
          booking.room?.title ||
          booking.room?.roomName ||
          "Room",

        status:
          booking.bookingStatus === "Completed"
            ? "Completed"
            : booking.bookingStatus === "Cancelled"
              ? "Cancelled"
              : "Upcoming",

        checkIn: booking.checkIn,

        checkOut: booking.checkOut,

        guests: booking.guests,

        amount: `₹${(booking.totalAmount || roomPrice).toLocaleString()}`,

        paymentStatus: booking.paymentStatus,

      };

    });

    setBookings(formattedBookings);

  }, []);


  return (
    <>
      <Navbar />

      <main className="my-bookings-page">
        <BookingHero />

        <div className="my-bookings-container">
          <BookingStats bookings={bookings} />

          <BookingFilters
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            sort={sort}
            setSort={setSort}
          />

          <BookingTabs
            filter={filter}
            setFilter={setFilter}
          />

          <BookingList
            bookings={bookings}
            setBookings={setBookings}
            search={search}
            filter={filter}
            sort={sort}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default MyBookings;
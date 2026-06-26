import "./BookingList.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BookingDetailsModal from "../BookingDetailsModal/BookingDetailsModal";
import BookingCard from "../BookingCard/BookingCard";
import RewardsCard from "../RewardsCard/RewardsCard";

function BookingList({
  bookings,
  setBookings,
  search,
  filter,
  sort,
}) {

  
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [showDetails, setShowDetails] = useState(false);
  const navigate = useNavigate();
  const handleCancelBooking = (bookingId) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    const storedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const updatedBookings = storedBookings.map((booking) => {

      if (booking.bookingId === bookingId) {

        return {
          ...booking,
          bookingStatus: "Cancelled",
        };

      }

      return booking;

    });

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId
          ? {
            ...booking,
            status: "Cancelled",
          }
          : booking
      )
    );

  };

  const handleModifyBooking = (bookingId) => {

    const storedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const booking = storedBookings.find(
      (item) => item.bookingId === bookingId
    );

    if (!booking) return;

    navigate("/booking", {
      state: {
        room: booking.room,
        booking,
        isEditing: true,
      },
    });

  };
  const handleViewDetails = (bookingId) => {

    const storedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const booking = storedBookings.find(
      (item) => item.bookingId === bookingId
    );

    if (!booking) return;

    setSelectedBooking(booking);

    setShowDetails(true);

  };

  useEffect(() => {

    const storedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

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
          booking.bookingStatus === "Confirmed"
            ? "Upcoming"
            : booking.bookingStatus || "Upcoming",

        checkIn: booking.checkIn,

        checkOut: booking.checkOut,

        guests: `${booking.guests} Guest${booking.guests > 1 ? "s" : ""}`,

        amount: `₹${roomPrice.toLocaleString()}`,

        paymentStatus: booking.paymentStatus,
      };
    });

    setBookings(formattedBookings);

  }, []);
  console.log("Formatted Bookings:", bookings);
  const filteredBookings = [...bookings]
  .filter((booking) => {

    const matchesSearch =
      booking.id.toLowerCase().includes(search.toLowerCase()) ||
      booking.roomName.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All Bookings" ||
      booking.status === filter;

    return matchesSearch && matchesFilter;

  })
  .sort((a, b) => {

    if (sort === "Newest First")
      return b.id.localeCompare(a.id);

    if (sort === "Oldest First")
      return a.id.localeCompare(b.id);

    if (sort === "Highest Amount")
      return Number(b.amount.replace(/[₹,]/g, "")) -
             Number(a.amount.replace(/[₹,]/g, ""));

    if (sort === "Lowest Amount")
      return Number(a.amount.replace(/[₹,]/g, "")) -
             Number(b.amount.replace(/[₹,]/g, ""));

    return 0;

  });
  return (
    <section className="booking-list-section">

      <div className="booking-list-layout">

        <div className="booking-list-left">

          {filteredBookings.length > 0 ? (

  filteredBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={handleCancelBooking}
                onModify={handleModifyBooking}
                onView={handleViewDetails}
              />
            ))

          ) : (

            <div className="booking-empty">
              <h3>No Bookings Yet</h3>
              <p>Your confirmed bookings will appear here.</p>
            </div>

          )}

        </div>

        <div className="booking-list-right">
          <RewardsCard />
        </div>
        <BookingDetailsModal
          isOpen={showDetails}
          onClose={() => setShowDetails(false)}
          booking={selectedBooking}
        />


      </div>

    </section>
  );
}

export default BookingList;
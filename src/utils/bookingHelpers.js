// Search Bookings
export const searchBookings = (bookings, searchTerm) => {
  if (!searchTerm) return bookings;

  return bookings.filter((booking) => {
    return (
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.roomName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });
};

// Filter Bookings
export const filterBookings = (bookings, status) => {
  if (!status || status === "All") {
    return bookings;
  }

  return bookings.filter(
    (booking) =>
      booking.status.toLowerCase() === status.toLowerCase()
  );
};

// Sort Bookings
export const sortBookings = (bookings, sortType) => {
  const sortedBookings = [...bookings];

  switch (sortType) {
    case "Newest First":
      return sortedBookings.sort(
        (a, b) =>
          new Date(b.checkIn) - new Date(a.checkIn)
      );

    case "Oldest First":
      return sortedBookings.sort(
        (a, b) =>
          new Date(a.checkIn) - new Date(b.checkIn)
      );

    case "Highest Amount":
      return sortedBookings.sort(
        (a, b) =>
          parseInt(
            b.amount.replace(/[₹,]/g, "")
          ) -
          parseInt(
            a.amount.replace(/[₹,]/g, "")
          )
      );

    case "Lowest Amount":
      return sortedBookings.sort(
        (a, b) =>
          parseInt(
            a.amount.replace(/[₹,]/g, "")
          ) -
          parseInt(
            b.amount.replace(/[₹,]/g, "")
          )
      );

    default:
      return sortedBookings;
  }
};

// Get Booking Statistics
export const getBookingStats = (bookings) => {
  const totalBookings = bookings.length;

  const upcomingBookings = bookings.filter(
    (booking) => booking.status === "Upcoming"
  ).length;

  const completedBookings = bookings.filter(
    (booking) => booking.status === "Completed"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  const totalSpent = bookings
    .filter(
      (booking) =>
        booking.paymentStatus === "Paid"
    )
    .reduce((total, booking) => {
      return (
        total +
        parseInt(
          booking.amount.replace(/[₹,]/g, "")
        )
      );
    }, 0);

  return {
    totalBookings,
    upcomingBookings,
    completedBookings,
    cancelledBookings,
    totalSpent,
  };
};

// Get Total Reward Points
export const getTotalRewardPoints = (bookings) => {
  return bookings.reduce(
    (total, booking) =>
      total + booking.rewardPoints,
    0
  );
};

// Format Currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

// Calculate Nights
export const calculateNights = (
  checkIn,
  checkOut
) => {
  const startDate = new Date(checkIn);
  const endDate = new Date(checkOut);

  const difference =
    endDate.getTime() - startDate.getTime();

  return Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );
};

// Generate Booking Status Badge Class
export const getStatusClass = (status) => {
  switch (status) {
    case "Upcoming":
      return "booking-status-upcoming";

    case "Completed":
      return "booking-status-completed";

    case "Cancelled":
      return "booking-status-cancelled";

    default:
      return "";
  }
};

// Get Membership Level
export const getMembershipLevel = (points) => {
  if (points >= 20000) {
    return "Platinum";
  }

  if (points >= 10000) {
    return "Gold";
  }

  if (points >= 5000) {
    return "Silver";
  }

  return "Bronze";
};

// Get Progress To Next Level
export const getNextLevelProgress = (
  points
) => {
  if (points >= 20000) {
    return 100;
  }

  if (points >= 10000) {
    return ((points - 10000) / 10000) * 100;
  }

  if (points >= 5000) {
    return ((points - 5000) / 5000) * 100;
  }

  return (points / 5000) * 100;
};
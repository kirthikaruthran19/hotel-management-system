export function generateBookingId() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    const bookingCount =
        JSON.parse(localStorage.getItem("hotelBookings"))?.length || 0;

    const serial = String(bookingCount + 1).padStart(4, "0");

    return `GPH${year}${month}${day}${serial}`;

}
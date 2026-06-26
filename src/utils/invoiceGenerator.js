import html2pdf from "html2pdf.js";

export function downloadInvoice(booking) {

    const invoice = `
        <div style="padding:30px;font-family:Arial">

            <h1 style="color:#c8a74e">
                GRAND PALACE HOTEL
            </h1>

            <h3>Booking Invoice</h3>

            <hr>

            <p><strong>Booking ID:</strong> ${booking.bookingId}</p>

            <p><strong>Guest Name:</strong> ${booking.fullName}</p>

            <p><strong>Room:</strong> ${booking.room?.name || "-"}</p>

            <p><strong>Check In:</strong> ${booking.checkIn}</p>

            <p><strong>Check Out:</strong> ${booking.checkOut}</p>

            <p><strong>Guests:</strong> ${booking.guests}</p>

            <p><strong>Payment Method:</strong> ${booking.paymentMethod}</p>

            <p><strong>Payment Status:</strong> ${booking.paymentStatus}</p>

            <p><strong>Total Amount:</strong> ₹${booking.totalAmount}</p>

            <p><strong>Booking Date:</strong>
                ${new Date(booking.bookingDate).toLocaleString()}
            </p>

            <hr>

            <h3>
                Thank you for choosing
                Grand Palace Hotel.
            </h3>

        </div>
    `;

    html2pdf()
        .from(invoice)
        .set({

            margin: 10,

            filename: `Invoice_${booking.bookingId}.pdf`,

            html2canvas: {
                scale: 2,
            },

            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait",
            },

        })
        .save();
}
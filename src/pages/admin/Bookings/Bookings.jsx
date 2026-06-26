import styles from "./Bookings.module.css";
import { useState, useEffect } from "react";
import Sidebar from "../../../admin-components/Sidebar/Sidebar";
import Topbar from "../../../admin-components/Topbar/Topbar";
import {
    FaCalendarCheck,
    FaSignInAlt,
    FaSignOutAlt,
    FaTimesCircle,
    FaCheckCircle,
    FaEye,

} from "react-icons/fa";






function Bookings() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [checkInDate, setCheckInDate] = useState("");
    const [checkOutDate, setCheckOutDate] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [bookingData, setBookingData] = useState([]);
    useEffect(() => {

        const storedBookings =
            JSON.parse(localStorage.getItem("hotelBookings")) || [];

        setBookingData(storedBookings);

    }, []);
    const [selectedBooking, setSelectedBooking] = useState(null);

    const handleView = (booking) => {
    console.log("Booking:", booking);

    setSelectedBooking(booking);
    setShowModal(true);
};
    const updateStatus = (bookingId, status) => {

        const updatedBookings = bookingData.map((booking) =>

            booking.bookingId === bookingId
                ? {
                    ...booking,
                    bookingStatus: status,
                }
                : booking

        );

        setBookingData(updatedBookings);

        localStorage.setItem(
            "hotelBookings",
            JSON.stringify(updatedBookings)
        );

        if (selectedBooking?.bookingId === bookingId) {
            setSelectedBooking({
                ...selectedBooking,
                bookingStatus: status,
            });
        }
    };
    const handleApprove = (id) => {
        setBookingData((prev) =>
            prev.map((booking) =>
                booking.id === id
                    ? { ...booking, status: "Confirmed" }
                    : booking
            )
        );
    };

    const handleReject = (id) => {
        setBookingData((prev) =>
            prev.map((booking) =>
                booking.id === id
                    ? { ...booking, status: "Cancelled" }
                    : booking
            )
        );
    };

    const handleHold = (id) => {
        setBookingData((prev) =>
            prev.map((booking) =>
                booking.id === id
                    ? { ...booking, status: "Pending" }
                    : booking
            )
        );
    };




    const filteredBookings = bookingData.filter((booking) => {

        const searchMatch =
            booking.bookingId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.roomNo?.toString().includes(searchTerm);

        const statusMatch =
            statusFilter === "" ||
            booking.bookingStatus === statusFilter;

        const checkInMatch =
            checkInDate === "" ||
            booking.checkIn === checkInDate;

        const checkOutMatch =
            checkOutDate === "" ||
            booking.checkOut === checkOutDate;

        return (
            searchMatch &&
            statusMatch &&
            checkInMatch &&
            checkOutMatch
        );
    });
    return (
        <div className={styles.layout}>

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className={styles.mainContent}>

                <Topbar
                    title="Bookings Management"
                    subtitle="Manage hotel bookings"
                />

                <div className={styles.bookingsPage}>

                    {/* Header */}
                    <div className={styles.pageHeader}>
                        <div>
                            <h1>Bookings Management</h1>
                            <p>Dashboard / Bookings</p>
                        </div>

                        <button className={styles.dateBtn}>
                            24 June 2026
                        </button>
                    </div>

                    {/* Stats Cards */}
                    <div className={styles.statsGrid}>

                        <div className={styles.card}>
                            <h4>Total Bookings</h4>
                            <h2>248</h2>
                        </div>

                        <div className={styles.card}>
                            <h4>Pending</h4>
                            <h2>18</h2>
                        </div>

                        <div className={styles.card}>
                            <h4>Confirmed</h4>
                            <h2>230</h2>
                        </div>

                        <div className={styles.card}>
                            <h4>Checked In</h4>
                            <h2>28</h2>
                        </div>

                        <div className={styles.card}>
                            <h4>Checked Out</h4>
                            <h2>42</h2>
                        </div>

                        <div className={styles.card}>
                            <h4>Cancelled</h4>
                            <h2>10</h2>
                        </div>

                    </div>


                    <div className={styles.filterBar}>

                        <input
                            type="text"
                            placeholder="Search Booking..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            className={styles.searchInput}
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) =>
                                setStatusFilter(e.target.value)
                            }
                            className={styles.select}
                        >
                            <option value="">
                                All Status
                            </option>

                            <option value="Pending">
                                Pending
                            </option>

                            <option value="Confirmed">
                                Confirmed
                            </option>

                            <option value="Checked In">
                                Checked In
                            </option>

                            <option value="Checked Out">
                                Checked Out
                            </option>

                            <option value="Cancelled">
                                Cancelled
                            </option>
                        </select>

                        <div className={styles.dateField}>
                            <span>Check In</span>

                            <input
                                type="date"
                                value={checkInDate}
                                onChange={(e) =>
                                    setCheckInDate(e.target.value)
                                }
                                className={styles.dateInput}
                            />
                        </div>

                        <div className={styles.dateField}>
                            <span>Check Out</span>

                            <input
                                type="date"
                                value={checkOutDate}
                                onChange={(e) =>
                                    setCheckOutDate(e.target.value)
                                }
                                className={styles.dateInput}
                            />
                        </div>

                        <button className={styles.filterBtn}>
                            Filter
                        </button>

                        <button
                            className={styles.resetBtn}
                            onClick={() => {
                                setSearchTerm("");
                                setStatusFilter("");
                                setCheckInDate("");
                                setCheckOutDate("");
                            }}
                        >
                            Reset
                        </button>

                    </div>

                    {/* Content Area */}

                    <div className={styles.contentGrid}>

                        {/* Full Width Table */}

                        <div className={styles.tableContainer}>
                            <table className={styles.table}>

                                <thead>
                                    <tr>
                                        <th>Booking ID</th>
                                        <th>Customer</th>
                                        <th>Room</th>
                                        <th>Check In</th>
                                        <th>Check Out</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {filteredBookings.map((booking) => (

                                        <tr key={booking.bookingId}>

                                            <td>{booking.bookingId}</td>

                                            <td>{booking.customerName}</td>

                                            <td>{booking.roomNo}</td>

                                            <td>{booking.checkIn}</td>

                                            <td>{booking.checkOut}</td>

                                            <td>₹{booking.totalAmount}</td>

                                            <td>
                                                <span
                                                    className={
                                                        booking.bookingStatus=== "Pending"
                                                            ? styles.pending
                                                            : booking.bookingStatus === "Confirmed"
                                                                ? styles.confirmed
                                                                : booking.bookingStatus === "Checked In"
                                                                    ? styles.checkedin
                                                                    : booking.bookingStatus=== "Checked Out"
                                                                        ? styles.checkedout
                                                                        : booking.bookingStatus === "Cancelled"
                                                                            ? styles.cancelled
                                                                            : ""
                                                    }
                                                >
                                                    {booking.bookingStatus}
                                                </span>
                                            </td>

                                            {/* Actions Column */}

                                            <td>
    <button
        className={styles.viewActionBtn}
        onClick={() => alert("Button Clicked")}
    >
        <FaEye />
        View
    </button>
</td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>
                        </div>

                    </div>

                    {/* Analytics Section */}

                    <div className={styles.analyticsGrid}>

                        {/* Booking Status */}

                        <div className={styles.infoCard}>
                            <h3>Booking Status Overview</h3>

                            <div className={styles.chartCircle}>
                                <span>248</span>
                                <small>Total</small>
                            </div>

                            <ul className={styles.statusList}>
                                <li>🟡 Pending - 18</li>
                                <li>🟢 Confirmed - 230</li>
                                <li>🔵 Checked In - 28</li>
                                <li>🟣 Checked Out - 42</li>
                                <li>🔴 Cancelled - 10</li>
                            </ul>
                        </div>

                        {/* Today Summary */}

                        <div className={styles.infoCard}>
                            <h3>Today's Summary</h3>

                            <div className={styles.summaryItem}>
                                <div className={styles.summaryLeft}>
                                    <div className={styles.bookingIcon}>
                                        <FaCalendarCheck />
                                    </div>
                                    <span>New Bookings</span>
                                </div>
                                <strong>8</strong>
                            </div>

                            <div className={styles.summaryItem}>
                                <div className={styles.summaryLeft}>
                                    <div className={styles.checkinIcon}>
                                        <FaSignInAlt />
                                    </div>
                                    <span>Check-ins</span>
                                </div>
                                <strong>6</strong>
                            </div>

                            <div className={styles.summaryItem}>
                                <div className={styles.summaryLeft}>
                                    <div className={styles.checkoutIcon}>
                                        <FaSignOutAlt />
                                    </div>
                                    <span>Check-outs</span>
                                </div>
                                <strong>7</strong>
                            </div>

                            <div className={styles.summaryItem}>
                                <div className={styles.summaryLeft}>
                                    <div className={styles.cancelIcon}>
                                        <FaTimesCircle />
                                    </div>
                                    <span>Cancelled</span>
                                </div>
                                <strong>2</strong>
                            </div>
                        </div>

                        {/* Upcoming Checkins */}

                        <div className={styles.infoCard}>
                            <h3>Upcoming Check-ins</h3>

                            <div className={styles.guestRow}>
                                <span>BK1004</span>
                                <span>Priya Sharma</span>
                            </div>

                            <div className={styles.guestRow}>
                                <span>BK1005</span>
                                <span>Rahul Verma</span>
                            </div>

                            <div className={styles.guestRow}>
                                <span>BK1009</span>
                                <span>Ramesh Singh</span>
                            </div>

                            <button className={styles.viewBtn}>
                                View All Upcoming
                            </button>
                        </div>

                        {/* Export */}

                        <div className={styles.infoCard}>
                            <h3>Export Bookings</h3>

                            <p className={styles.exportText}>
                                Download bookings report.
                            </p>

                            <div className={styles.exportBtns}>
                                <button className={styles.excelBtn}>
                                    Export Excel
                                </button>

                                <button className={styles.pdfBtn}>
                                    Export PDF
                                </button>
                            </div>
                        </div>

                    </div>



                </div>

            </div>


            {showModal && selectedBooking && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>

                        <h2>Booking Details</h2>

                        <div className={styles.bookingDetails}>
                            <p>
                                <strong>Booking ID:</strong>
                                {selectedBooking.Id}
                            </p>

                            <p>
                                <strong>Customer:</strong>
                                {selectedBooking.customer}
                            </p>

                            <p>
                                <strong>Room:</strong>
                                {selectedBooking.room}
                            </p>

                            <p>
                                <strong>Check In:</strong>
                                {selectedBooking.checkIn}
                            </p>

                            <p>
                                <strong>Check Out:</strong>
                                {selectedBooking.checkOut}
                            </p>

                            <p>
                                <strong>Status:</strong>
                                {selectedBooking.status}
                            </p>

                            <p>
                                <strong>Amount:</strong>
                                ₹{selectedBooking.amount}
                            </p>
                        </div>

                        <div className={styles.modalActions}>

                            <button
                                className={styles.confirmBtn}
                                onClick={() =>
                                    updateStatus(
                                        selectedBooking.bookingId,
                                        "Confirmed"
                                    )
                                }
                            >
                                <FaCheckCircle />
                                Confirm Booking
                            </button>

                            <button
                                className={styles.cancelBtn}
                                onClick={() =>
                                    updateStatus(
                                        selectedBooking.bookingId,
                                        "Cancelled"
                                    )
                                }
                            >
                                <FaTimesCircle />
                                Cancel Booking
                            </button>

                            <button
                                className={styles.checkinBtn}
                                onClick={() =>
                                    updateStatus(
                                        selectedBooking.bookingId,
                                        "Checked In"
                                    )
                                }
                            >
                                <FaSignInAlt />
                                Check In
                            </button>

                            <button
                                className={styles.checkoutBtn}
                                onClick={() =>
                                    updateStatus(
                                        selectedBooking.bookingId,
                                        "Checked Out"
                                    )
                                }
                            >
                                <FaSignOutAlt />
                                Check Out
                            </button>

                        </div>

                        <button
                            className={styles.closeBtn}
                            onClick={() =>
                                setShowModal(false)
                            }
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Bookings;
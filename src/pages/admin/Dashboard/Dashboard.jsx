import styles from "./Dashboard.module.css";

import Sidebar from "../../../admin-components/Sidebar/Sidebar";
import Topbar from "../../../admin-components/Topbar/Topbar";

import StatCard from "../../../admin-components/StatCard/StatCard";

import RevenueChart from "../../../admin-components/RevenueChart/RevenueChart";
import BookingStatus from "../../../admin-components/BookingStatus/BookingStatus";

import RecentBookings from "../../../admin-components/RecentBookings/RecentBookings";
import RecentActivities from "../../../admin-components/RecentActivities/RecentActivities";
import { useEffect, useState } from "react";
import {
    MdHotel,
    MdMeetingRoom,
    MdBedroomParent,
    MdCalendarMonth,
    MdPending,
    MdCheckCircle,
    MdCurrencyRupee,
    MdPayments,
} from "react-icons/md";

function Dashboard() {

    const [rooms, setRooms] = useState([]);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        const storedRooms =
            JSON.parse(localStorage.getItem("hotelRooms")) || [];

        const storedBookings =
            JSON.parse(localStorage.getItem("hotelBookings")) || [];

        setRooms(storedRooms);
        setBookings(storedBookings);

    }, []);
    const totalRooms = rooms.length;

    const availableRooms =
        rooms.filter(room => room.status === "Available").length;

    const occupiedRooms =
        rooms.filter(room => room.status === "Occupied").length;

    const maintenanceRooms =
        rooms.filter(room => room.status === "Maintenance").length;

    const totalBookings =
        bookings.length;

    const pendingBookings =
        bookings.filter(
            booking => booking.status === "Pending"
        ).length;

    const confirmedBookings =
        bookings.filter(
            booking => booking.status === "Confirmed"
        ).length;

    const totalRevenue =
        bookings.reduce(
            (sum, booking) =>
                sum + Number(booking.total || 0),
            0
        );
    return (
        <div className={styles.dashboardContainer}>

            <Sidebar />

            <main className={styles.mainContent}>

                <Topbar
                    title="Dashboard"
                    subtitle="Welcome back, Admin 👋"
                />

                {/* Statistics Cards */}

                <div className={styles.statsGrid}>

                    <StatCard
                        icon={<MdHotel color="#d4af37" />}
                        title="Total Rooms"
                       value={totalRooms}
                        change="View all rooms"
                        color="#d4af37"
                    />

                    <StatCard
                        icon={<MdMeetingRoom color="#4ade80" />}
                        title="Available Rooms"
                        value={availableRooms}
                        change="↑ 5 from yesterday"
                        color="#4ade80"
                    />

                    <StatCard
                        icon={<MdBedroomParent color="#ef4444" />}
                        title="Occupied Rooms"
                        value={occupiedRooms}
                        change="↑ 3 from yesterday"
                        color="#ef4444"
                    />

                    <StatCard
                        icon={<MdCalendarMonth color="#d4af37" />}
                        title="Total Bookings"
                        value={totalBookings}
                        change="↑ 12 from yesterday"
                        color="#4ade80"
                    />

                    <StatCard
                        icon={<MdPending color="#f59e0b" />}
                        title="Pending Bookings"
                       value={pendingBookings}
                        change="↓ 2 from yesterday"
                        color="#ef4444"
                    />

                    <StatCard
                        icon={<MdCheckCircle color="#22c55e" />}
                        title="Confirmed Bookings"
                       value={confirmedBookings}
                        change="↑ 14 from yesterday"
                        color="#22c55e"
                    />

                    <StatCard
                        icon={<MdCurrencyRupee color="#d4af37" />}
                        title="Today's Revenue"
                       value="₹0"
                        change="↑ 8.5% from yesterday"
                        color="#22c55e"
                    />

                    <StatCard
                        icon={<MdPayments color="#d4af37" />}
                        title="Total Revenue"
                       value={`₹${totalRevenue}`}
                        change="↑ 12.3% from last month"
                        color="#22c55e"
                    />

                </div>

                {/* Charts */}

                <div className={styles.chartGrid}>
                    <RevenueChart />
                    <BookingStatus />
                </div>

                {/* Bottom Section */}

                <RecentBookings />

                <div className={styles.activitiesSection}>
                    <RecentActivities />
                </div>

            </main>

        </div>
    );
}

export default Dashboard;
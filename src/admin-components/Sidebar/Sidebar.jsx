import styles from "./Sidebar.module.css";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import {
    MdDashboard,
    MdMeetingRoom,
    MdCalendarMonth,
    MdPayments,
    MdPeople,
    MdSettings,
    MdLogout,
} from "react-icons/md";

import hotelImage from "../../assets/images/admin/admin-login.jpg";

function Sidebar() {
    const navigate = useNavigate();
    const handleLogout = () => {
        Swal.fire({
            title: "Logout?",
            text: "Are you sure you want to logout?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d4af37",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, Logout",
            cancelButtonText: "Cancel",
            background: "#111827",
            color: "#ffffff",
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem("admin");

                Swal.fire({
                    title: "Logged Out",
                    text: "You have been logged out successfully.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                    background: "#111827",
                    color: "#ffffff",
                });

                setTimeout(() => {
                    navigate("/admin/login");
                }, 1500);
            }
        });
    };
    return (
        <aside className={styles.sidebar}>

            <div className={styles.logoSection}>
                <h2>GRAND PALACE</h2>
                <span>HOTEL</span>
            </div>

            <nav className={styles.navMenu}>

                <NavLink
                    to="/admin/dashboard"
                    className={({ isActive }) =>
                        isActive ? styles.active : ""
                    }
                >
                    <MdDashboard />
                    Dashboard
                </NavLink>

                <NavLink
                    to="/admin/rooms"
                    className={({ isActive }) =>
                        isActive ? styles.active : ""
                    }
                >
                    <MdMeetingRoom />
                    Rooms
                </NavLink>

                <NavLink
                    to="/admin/bookings"
                    className={({ isActive }) =>
                        isActive ? styles.active : ""
                    }
                >
                    <MdCalendarMonth />
                    Bookings
                </NavLink>

                <NavLink
                    to="/admin/payments"
                    className={({ isActive }) =>
                        isActive ? styles.active : ""
                    }
                >
                    <MdPayments />
                    Payments
                </NavLink>

                <NavLink
                    to="/admin/customers"
                    className={({ isActive }) =>
                        isActive ? styles.active : ""
                    }
                >
                    <MdPeople />
                    Customers
                </NavLink>

                <NavLink
                    to="/admin/settings"
                    className={({ isActive }) =>
                        isActive ? styles.active : ""
                    }
                >
                    <MdSettings />
                    Settings
                </NavLink>

            </nav>

            <div className={styles.bottomSection}>
                <button
                    className={styles.logoutBtn}
                    onClick={handleLogout}
                >
                    Logout
                </button>
                <img
                    src={hotelImage}
                    alt="Hotel"
                />
            </div>

        </aside>
    );
}

export default Sidebar;
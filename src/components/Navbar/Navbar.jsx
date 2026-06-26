import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import {
    FaHotel,
    FaBell,
    FaUserCircle,
    FaCalendarCheck,
    FaChevronDown,
    FaUser,
    FaCog,
    FaSignOutAlt,
    FaBars,
    FaTimes
} from "react-icons/fa";

function Navbar() {
    const [showDropdown, setShowDropdown] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    const currentUser =
        JSON.parse(localStorage.getItem("currentUser")) || {};

    const handleLogout = () => {
        setShowDropdown(false);
        localStorage.removeItem("currentUser");
        navigate("/");
    };
    const notifications =
        JSON.parse(localStorage.getItem("notifications")) || [];
    useEffect(() => {
        const handleClickOutside = (event) => {

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setShowDropdown(false);
            }

        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };

    }, []);
    return (
        <nav className="navbar">

            <div className="logo">
                <FaHotel />
                <span>Grand Palace</span>
            </div>
            <div
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <FaTimes /> : <FaBars />}
            </div>

            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

                <li>
                    <NavLink
                        to="/home"
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/rooms"
                        onClick={() => setMenuOpen(false)}
                    >
                        Rooms
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/facilities"
                        onClick={() => setMenuOpen(false)}
                    >
                        Facilities
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/gallery"
                        onClick={() => setMenuOpen(false)}
                    >
                        Gallery
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/offers"
                        onClick={() => setMenuOpen(false)}
                    >
                        Offers
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/about"
                        onClick={() => setMenuOpen(false)}
                    >
                        About Us
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/contact"
                        onClick={() => setMenuOpen(false)}
                    >
                        Contact
                    </NavLink>
                </li>



            </ul>
            <div className="nav-actions">

                <button
                    className="book-btn"
                    onClick={() => navigate("/booking")}
                >
                    Book Now
                </button>

                <div
                    className="notification"
                    onClick={() => navigate("/notifications")}
                >
                    <FaBell />
                    <span className="badge">
                        {notifications.length}
                    </span>
                </div>

                <div
                    className="profile-container"
                    ref={dropdownRef}
                >

                    <div
                        className="profile-btn"
                        onClick={() => {
                            setMenuOpen(false);
                            setShowDropdown(!showDropdown);
                        }}
                    >
                        <FaUserCircle />
                        <span>{currentUser.name || "Guest"}</span>

                        <FaChevronDown
                            className={`arrow-icon ${showDropdown ? "rotate" : ""
                                }`}
                        />
                    </div>

                    {showDropdown && (
                        <div className="dropdown-menu">

                            <Link
                                to="/account"
                                className="dropdown-item"
                                onClick={() => setShowDropdown(false)}
                            >
                                <FaUser />
                                <span>My Account</span>
                            </Link>

                            <Link
                                to="/my-bookings"
                                className="dropdown-item"
                                onClick={() => setShowDropdown(false)}
                            >
                                <FaCalendarCheck />
                                <span>My Bookings</span>
                            </Link>



                            <Link
                                to="/settings"
                                className="dropdown-item"
                                onClick={() => setShowDropdown(false)}
                            >
                                <FaCog />
                                <span>Settings</span>
                            </Link>

                            <button
                                className="dropdown-item"
                                onClick={handleLogout}
                            >
                                <FaSignOutAlt />
                                <span>Logout</span>
                            </button>
                        </div>
                    )}

                </div>

            </div>

        </nav>
    );
}

export default Navbar;
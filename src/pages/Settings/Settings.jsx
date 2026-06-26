import "./Settings.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { useState, useEffect } from "react";

import {
    FaCog,
    FaLock,
    FaBell,
    FaEnvelope,
    FaMoon,
    FaDesktop,
    FaShieldAlt,
    FaSignOutAlt,
    FaTrash,
    FaMapMarkerAlt,
    FaLaptop
} from "react-icons/fa";

function Settings() {
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark"
    );
    useEffect(() => {
  if (darkMode) {
    document.body.classList.add("dark-theme");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark-theme");
    localStorage.setItem("theme", "light");
  }
}, [darkMode]);
useEffect(() => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }
}, []);
    const currentUser =
        JSON.parse(localStorage.getItem("currentUser")) || {};

    return (
        <>
            <Navbar />

            <main className="settings-page">

                {/* HERO */}

                <section className="settings-hero">
                    <div className="settings-overlay">
                        <div className="settings-hero-content">
                            <div>
                                <h1>Settings</h1>
                                <p>Home &gt; Settings</p>
                            </div>

                            <div className="settings-user-box">
                                <span>Welcome Back,</span>
                                <h3>{currentUser.name || "Guest"} 👋</h3>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SETTINGS GRID */}

                <section className="settings-container">

                    {/* ACCOUNT */}

                    <div className="settings-card">
                        <h2>
                            <FaCog />
                            Account Settings
                        </h2>

                        <div className="setting-item">
                            <FaLock />
                            <div>
                                <h4>Change Password</h4>
                                <p>Update your account password</p>
                            </div>
                        </div>

                        <div className="setting-item">
                            <FaBell />
                            <div>
                                <h4>Notification Preferences</h4>
                                <p>Manage your notifications</p>
                            </div>
                        </div>

                        <div className="setting-item">
                            <FaEnvelope />
                            <div>
                                <h4>Email Alerts</h4>
                                <p>Manage email updates</p>
                            </div>
                        </div>
                    </div>

                    {/* APPEARANCE */}

                    <div className="settings-card">
                        <h2>
                            <FaMoon />
                            Appearance
                        </h2>

                        <p className="settings-subtitle">
                            Customize website appearance
                        </p>

                        <div className="theme-section">

                            <div className="theme-option">
                                <FaDesktop />
                                <span>Light Mode</span>
                            </div>

                            <div className="theme-option active-theme">
                                <FaMoon />
                                <span>Dark Mode</span>
                            </div>

                        </div>
                    </div>

                    {/* PRIVACY */}

                    <div className="settings-card">
                        <h2>
                            <FaShieldAlt />
                            Privacy
                        </h2>

                        <div className="setting-item">
                            <FaSignOutAlt />
                            <div>
                                <h4>Logout All Devices</h4>
                                <p>Sign out from all devices</p>
                            </div>
                        </div>

                        <div className="active-session">
                            <h4>Active Session</h4>

                            <div className="session-row">
                                <FaLaptop />
                                <span>Windows • Chrome</span>
                            </div>

                            <div className="session-row">
                                <FaMapMarkerAlt />
                                <span>Chennai, India</span>
                            </div>
                        </div>
                    </div>

                </section>

                {/* DANGER ZONE */}

                <section className="danger-zone">

                    <h2>⚠ Danger Zone</h2>

                    <div className="danger-card">

                        <div className="danger-left">
                            <FaTrash />
                            <div>
                                <h4>Delete Account</h4>
                                <p>
                                    Once deleted, your account cannot be restored.
                                </p>
                            </div>
                        </div>

                        <button className="delete-btn">
                            Delete Account
                        </button>

                    </div>

                </section>

            </main>

            <Footer />
        </>
    );
}

export default Settings;
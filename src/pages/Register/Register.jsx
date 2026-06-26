import "./Register.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    FaUser,
    FaPhone,
    FaEnvelope,
    FaLock,
    FaEye,
    FaGoogle,
    FaHotel,
    FaBed,
    FaConciergeBell,
    FaSwimmingPool
} from "react-icons/fa";

import registerBanner from "../../assets/images/auth/register-banner.webp.png";
function Register() {

    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = (e) => {
        e.preventDefault();


        // Full Name Validation
        if (form.name.trim().length < 3) {
            alert("Full Name must be at least 3 characters");
            return;
        }

        // Phone Validation
        if (!/^\d{10}$/.test(form.phone)) {
            alert("Please enter a valid 10-digit phone number");
            return;
        }

        // Email Validation
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(form.email)) {
            alert("Please enter a valid email address");
            return;
        }

        // Password Validation
        if (form.password.length < 6) {
            alert(
                "Password must be at least 6 characters"
            );
            return;
        }

        // Strong Password Validation
        const passwordPattern =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

        if (!passwordPattern.test(form.password)) {
            alert(
                "Password must contain:\n\n" +
                "• One uppercase letter\n" +
                "• One lowercase letter\n" +
                "• One number\n" +
                "• One special character"
            );
            return;
        }

        // Confirm Password Validation
        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(
            (user) =>
                user.email.toLowerCase() ===
                form.email.toLowerCase()
        );

        if (existingUser) {
            alert("Email already registered");
            return;
        }

        const newUser = {
            id: Date.now(),
            name: form.name,
            phone: form.phone,
            email: form.email,
            password: form.password,
        };

        users.push(newUser);

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        alert("Registration Successful!");

        navigate("/");


    };

    return (
        <div className="register-page">
            <div className="login-container">

                {/* LEFT SIDE */}

                <div className="login-left">

                    <img
                        src={registerBanner}
                        alt="Hotel"
                        className="hotel-image"
                    />

                    <div className="image-overlay">

                        <div className="hotel-badge">
                            <FaHotel />
                            <span>Luxury Hotel Since 2020</span>
                        </div>

                        <h1 className="hotel-title">
                            Join Grand Palace
                        </h1>

                        <p className="tagline">
                            Create your account and enjoy
                            luxury hospitality like never before.
                        </p>

                        <div className="stats">

                            <div>
                                <h2>500+</h2>
                                <span>Bookings</span>
                            </div>

                            <div>
                                <h2>4.9★</h2>
                                <span>Rating</span>
                            </div>

                            <div>
                                <h2>24/7</h2>
                                <span>Service</span>
                            </div>

                        </div>

                        <div className="feature-card">

                            <div className="feature-item">
                                <FaBed className="feature-icon" />
                                <h4>Comfortable</h4>
                                <p>Rooms</p>
                            </div>

                            <div className="feature-item">
                                <FaConciergeBell className="feature-icon" />
                                <h4>Luxury</h4>
                                <p>Dining</p>
                            </div>

                            <div className="feature-item">
                                <FaSwimmingPool className="feature-icon" />
                                <h4>Premium</h4>
                                <p>Facilities</p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* RIGHT SIDE */}

                <div className="login-right">

                    <div className="auth-card">

                        <div className="form-logo">
                            <FaHotel />
                            <span>Grand Palace</span>
                        </div>

                        <h1 className="welcome">
                            Create Account ✨
                        </h1>

                        <p className="subtitle">
                            Start your luxury stay experience today.
                        </p>

                        <form onSubmit={handleRegister}>

                            <label>Full Name</label>

                            <div className="input-box">
                                <FaUser />
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <label>Phone Number</label>

                            <div className="input-box">
                                <FaPhone />
                                <input
                                    type="tel"
                                    name="phone"
                                    maxLength="10"
                                    placeholder="Enter phone number"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <label>Email Address</label>

                            <div className="input-box">
                                <FaEnvelope />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter email address"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <label>Password</label>

                            <div className="input-box">
                                <FaLock />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Create password"
                                    onChange={handleChange}
                                    required
                                />

                                <FaEye
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    style={{ cursor: "pointer" }}
                                />
                            </div>

                            <label>Confirm Password</label>

                            <div className="input-box">
                                <FaLock />

                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="confirmPassword"
                                    placeholder="Confirm password"
                                    onChange={handleChange}
                                    required
                                />

                                <FaEye
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                    style={{ cursor: "pointer" }}
                                />
                            </div>
                            <div className="terms-check">
                                <input type="checkbox" required />
                                <span>
                                    I agree to the Terms & Conditions
                                </span>
                            </div>

                            <button
                                type="submit"
                                className="login-btn"
                            >
                                Create Account
                            </button>

                            <button
                                type="button"
                                className="google-btn"
                                onClick={() =>
                                    alert(
                                        "Google Sign Up is available in the production version."
                                    )
                                }
                            >
                                <FaGoogle />
                                Sign Up with Google
                            </button>

                        </form>

                        <p className="register-link">
                            Already have an account?
                            <Link to="/"> Login</Link>
                        </p>

                    </div>

                </div>

            </div>


        </div>


    );
}

export default Register;
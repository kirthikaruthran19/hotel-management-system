import "./Login.css";
import loginBanner from "../../assets/images/auth/login-banner.webp.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaHotel,
    FaGoogle,
    FaBed,
    FaConciergeBell,
    FaSwimmingPool
} from "react-icons/fa";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const handleLogin = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            alert("Email is required");
            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Enter a valid email address");
            return;
        }

        if (!password.trim()) {
            alert("Password is required");
            return;
        }

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        // No registered users
        if (users.length === 0) {
            alert("No account found. Please register first.");
            return;
        }
        const user = users.find(
            (u) =>
                u.email.toLowerCase() ===
                email.toLowerCase() &&
                u.password === password
        );

        if (!user) {
            alert("Invalid Email or Password");
            return;
        }

        localStorage.setItem(
            "currentUser",
            JSON.stringify(user)
        );

        alert(`Welcome ${user.name}!`);

        navigate("/home");
    };
    return (
        <div className="login-page">

            <div className="login-container">

                {/* LEFT SIDE */}

                {/* LEFT SIDE */}

                <div className="login-left">

                    <img
                        src={loginBanner}
                        alt="Hotel"
                        className="hotel-image"
                    />

                    <div className="image-overlay">

                        <div className="hotel-badge">
                            <FaHotel />
                            <span>Luxury Hotel Since 2020</span>
                        </div>

                        <h1 className="hotel-title">
                            Luxury Stay
                        </h1>

                        <p className="tagline">
                            Experience comfort and
                            world-class hospitality.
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
                            Welcome Back <span>👋</span>
                        </h1>

                        <p className="subtitle">
                            Login to continue your luxury journey.
                        </p>

                        <label>Email Address</label>

                        <div className="input-box">
                            <FaEnvelope />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <label>Password</label>

                        <div className="input-box">
                            <FaLock />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            {showPassword ? (
                                <FaEyeSlash
                                    onClick={() =>
                                        setShowPassword(false)
                                    }
                                    style={{ cursor: "pointer" }}
                                />
                            ) : (
                                <FaEye
                                    onClick={() =>
                                        setShowPassword(true)
                                    }
                                    style={{ cursor: "pointer" }}
                                />
                            )}
                        </div>

                        <div className="options">

                            <label className="remember-me">
                                <input type="checkbox" />
                                <span>Remember Me</span>
                            </label>

                            <a href="#" className="forgot-password">
                                Forgot Password?
                            </a>

                        </div>
                        <form onSubmit={handleLogin}>
                            <button
                                type="button"
                                className="login-btn"
                                onClick={handleLogin}
                            >
                                Login
                            </button>
                        </form>
                        <button
                            type="button"
                            className="google-btn"
                            onClick={() =>
                                alert(
                                    "Google Login Feature Coming Soon"
                                )
                            }
                        >
                            <FaGoogle />
                            Login with Google
                        </button>

                        <p className="register-link">
                            Don't have an account?
                            <Link to="/register"> Register</Link>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
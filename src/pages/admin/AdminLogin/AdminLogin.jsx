import styles from "./AdminLogin.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import adminImage from "../../../assets/images/admin/admin-login.jpg";
import { FaCrown } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (
            email === "admin@grandpalace.com" &&
            password === "admin123"
        ) {
            localStorage.setItem("adminLoggedIn", "true");
            navigate("/admin/dashboard");
        } else {
            alert("Invalid Credentials");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.loginWrapper}>

                <div className={styles.leftSection}>
                    <img src={adminImage} alt="Hotel" />
                </div>

                <div className={styles.rightSection}>
                    <div className={styles.loginCard}>

                        <div className={styles.logo}>

                            <FaCrown className={styles.crownIcon} />

                            <h2>GRAND PALACE</h2>

                            <p>HOTEL</p>

                        </div>
                        <h1>Admin Login</h1>

                        <p className={styles.subtitle}>
                            Welcome back! Please login to your admin account.
                        </p>

                        <form onSubmit={handleLogin}>

                            <div className={styles.inputGroup}>

                                <MdOutlineEmail
                                    className={styles.inputIcon}
                                />

                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                />

                            </div>

                            <div className={styles.inputGroup}>

                                <RiLockPasswordLine
                                    className={styles.inputIcon}
                                />

                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />

                                <FaEye
                                    className={styles.eyeIcon}
                                />

                            </div>

                            <button type="submit">
                                Login To Dashboard
                            </button>

                        </form>

                        <div className={styles.footerText}>

                            <HiShieldCheck
                                className={styles.shieldIcon}
                            />

                            <span>
                                Secure Access. Authorized Personnel Only.
                            </span>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default AdminLogin;
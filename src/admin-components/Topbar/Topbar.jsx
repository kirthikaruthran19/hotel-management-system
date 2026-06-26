import styles from "./Topbar.module.css";

import {
    MdNotifications,
    MdSearch,
} from "react-icons/md";

function Topbar({ title, subtitle }) {
    return (
        <header className={styles.topbar}>

            <div className={styles.leftSection}>
                <h1 className={styles.pageTitle}>
                    {title}
                </h1>

                <p className={styles.welcomeText}>
                    {subtitle}
                </p>
            </div>

            <div className={styles.rightSection}>

                <div className={styles.searchBox}>
                    <MdSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search..."
                    />
                </div>

                <button className={styles.notificationBtn}>
                    <MdNotifications />

                    <span className={styles.notificationBadge}>
                        5
                    </span>
                </button>

                <div className={styles.profileSection}>

                    <div className={styles.profileImage}>
                        A
                    </div>

                    <div className={styles.profileInfo}>
                        <h4>Admin</h4>
                        <span>Hotel Manager</span>
                    </div>

                </div>

            </div>

        </header>
    );
}

export default Topbar;
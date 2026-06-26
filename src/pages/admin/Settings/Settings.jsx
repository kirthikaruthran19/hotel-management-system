import styles from "./Settings.module.css";

import Sidebar from "../../../admin-components/Sidebar/Sidebar";
import Topbar from "../../../admin-components/Topbar/Topbar";

import SettingsSidebar from "../../../admin-components/Settings/SettingsSidebar/SettingsSidebar";
import HotelInformation from "../../../admin-components/Settings/HotelInformation/HotelInformation";
import GeneralSettings from "../../../admin-components/Settings/GeneralSettings/GeneralSettings";
import RoomSettings from "../../../admin-components/Settings/RoomSettings/RoomSettings";
import BookingSettings from "../../../admin-components/Settings/BookingSettings/BookingSettings";
import PaymentSettings from "../../../admin-components/Settings/PaymentSettings/PaymentSettings";
import EmailSettings from "../../../admin-components/Settings/EmailSettings/EmailSettings";
import AboutSystem from "../../../admin-components/Settings/AboutSystem/AboutSystem";

function Settings() {
  return (
    <div className={styles.settingsPage}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className={styles.mainContent}>
        <Topbar
          title="Settings"
          subtitle="Dashboard > Settings"
        />

        <div className={styles.settingsLayout}>
          
          {/* Left Settings Menu */}
          <div className={styles.leftSection}>
            <SettingsSidebar />
          </div>

          {/* Right Settings Content */}
          <div className={styles.rightSection}>
            
            {/* Hotel Information */}
            <HotelInformation />

            {/* Middle Cards */}
            <div className={styles.middleGrid}>
              <GeneralSettings />
              <RoomSettings />
              <BookingSettings />
            </div>

            {/* Bottom Cards */}
            <div className={styles.bottomGrid}>
              <PaymentSettings />
              <EmailSettings />
              <AboutSystem />
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;
import { useState } from "react";

import "./MyAccount.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import AccountHero from "../../components/MyAccount/AccountHero/AccountHero";
import ProfileCard from "../../components/MyAccount/ProfileCard/ProfileCard";
import ProfileInfo from "../../components/MyAccount/ProfileInfo/ProfileInfo";
import AccountStats from "../../components/MyAccount/AccountStats/AccountStats";
import AccountActions from "../../components/MyAccount/AccountActions/AccountActions";

import EditProfileModal from "../../components/MyAccount/EditProfileModal/EditProfileModal";
import ChangePasswordModal from "../../components/MyAccount/ChangePasswordModal/ChangePasswordModal";

function MyAccount() {
  const [showEditProfile, setShowEditProfile] =
    useState(false);

  const [
    showChangePassword,
    setShowChangePassword,
  ] = useState(false);

  return (
    <>
      <Navbar />

      <main className="account-page">

        <AccountHero />

        <section className="account-main-section">

          <div className="account-section-heading">
            <h2 className="account-section-title">
              Profile Information
            </h2>

            <p className="account-section-subtitle">
              Manage your account information
              and preferences.
            </p>
          </div>

          <div className="account-content-grid">

            <ProfileCard />

            <ProfileInfo />

            <AccountStats />

          </div>

        </section>

        <AccountActions
          onEditProfile={() =>
            setShowEditProfile(true)
          }
          onChangePassword={() =>
            setShowChangePassword(true)
          }
        />

        <EditProfileModal
          isOpen={showEditProfile}
          onClose={() =>
            setShowEditProfile(false)
          }
        />

        <ChangePasswordModal
          isOpen={showChangePassword}
          onClose={() =>
            setShowChangePassword(false)
          }
        />

      </main>

      <Footer />
    </>
  );
}

export default MyAccount;
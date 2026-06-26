import "./GuestInformation.css";
import {
  FaLock,
  FaShieldAlt,
} from "react-icons/fa";

function GuestInformation({
  room,
  bookingData,
  setBookingData,
}) {
  return (
    <section className="booking-guest-section">

      <div className="booking-guest-container">

        <h2 className="booking-guest-title">
          4. GUEST INFORMATION
        </h2>

        <div className="booking-guest-form">

          <div className="booking-guest-field">
            <label>
              Full Name <span>*</span>
            </label>

            <input
              type="text"
              placeholder="Enter full name"
              className="booking-guest-input"
              value={bookingData.fullName}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  fullName: e.target.value,
                })
              }
            />
          </div>

          <div className="booking-guest-field">
            <label>
              Email Address <span>*</span>
            </label>

            <input
              type="email"
              placeholder="Enter email"
              className="booking-guest-input"
              value={bookingData.email}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  email: e.target.value,
                })
              }
            />
          </div>

          <div className="booking-guest-field">
            <label>
              Phone Number <span>*</span>
            </label>

            <input
              type="tel"
              placeholder="Enter phone number"
              className="booking-guest-input"
              value={bookingData.phone}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  phone: e.target.value,
                })
              }
            />
          </div>

          <div className="booking-guest-field">
            <label>
              Country <span>*</span>
            </label>

            <select
              className="booking-guest-select"
              value={bookingData.country}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  country: e.target.value,
                })
              }
            >
              <option value="">Select country</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
              <option>Australia</option>
            </select>
          </div>

          <div className="booking-guest-field booking-guest-full">
            <label>
              Address <span>*</span>
            </label>

            <input
              type="text"
              placeholder="Enter address"
              className="booking-guest-input"
              value={bookingData.address}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  address: e.target.value,
                })
              }
            />
          </div>

          <div className="booking-guest-field">
            <label>City</label>

            <input
              type="text"
              placeholder="Enter city"
              className="booking-guest-input"
              value={bookingData.city}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  city: e.target.value,
                })
              }
            />
          </div>

          <div className="booking-guest-field">
            <label>
              Zip Code <span>*</span>
            </label>

            <input
              type="text"
              placeholder="Enter zip code"
              className="booking-guest-input"
              value={bookingData.zipCode}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  zipCode: e.target.value,
                })
              }
            />
          </div>

        </div>

        <div className="booking-guest-info-cards">

          <div className="booking-guest-info-card">
            <FaLock />

            <div>
              <h4>Secure Information</h4>
              <p>Your data is protected</p>
            </div>
          </div>

          <div className="booking-guest-info-card">
            <FaShieldAlt />

            <div>
              <h4>Fast & Easy Booking</h4>
              <p>Takes less than 2 minutes</p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default GuestInformation;
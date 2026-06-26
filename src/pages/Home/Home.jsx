import "./Home.css";
import { useNavigate } from "react-router-dom";
import heroImage from "../../assets/images/home/hero.jpg";
import Navbar from "../../components/Navbar/Navbar";
import FeaturedRooms from "../../components/FeaturedRooms/FeaturedRooms";
import Amenities from "../../components/Amenities/Amenities";
import Testimonials from "../../components/Testimonials/Testimonials";
import ContactInfo from "../../components/ContactInfo/ContactInfo";
import Footer from "../../components/Footer/Footer";
function Home() {
  const navigate = useNavigate();
  return (
    <div className="home">
      {/* Navbar */}
      <Navbar />
      {/* HERO SECTION */}

      <section
        className="hero"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="hero-overlay">

          <div className="hero-content">

            <div className="hero-badge">
              ⭐ LUXURY HOTEL EXPERIENCE
            </div>

            <h1 className="hero-title">
              EXPERIENCE <span>LUXURY</span>
              <br />
              LIKE NEVER BEFORE
            </h1>

            <p className="hero-subtitle">
              Premium Rooms • Fine Dining • Spa & Wellness
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => navigate("/rooms")}
              >
                Book Your Stay →
              </button>

              <button
                className="secondary-btn"
                onClick={() => navigate("/rooms")}
              >
                Explore Rooms →
              </button>
            </div>

            <div className="hero-stats">

              <div className="stat-box">
                <h2>500+</h2>
                <p>Rooms</p>
              </div>

              <div className="stat-box">
                <h2>10K+</h2>
                <p>Guests</p>
              </div>

              <div className="stat-box">
                <h2>4.9★</h2>
                <p>Rating</p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Featured Rooms */}

      <FeaturedRooms />
      <Amenities />
      <Testimonials />
      <ContactInfo />
      <Footer />

    </div>
  );
}

export default Home;
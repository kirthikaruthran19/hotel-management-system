import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,

  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock
} from "react-icons/fa";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo Section */}

        <div className="footer-col">
          <h2 className="footer-logo">
            GRAND PALACE
          </h2>

          <span className="footer-tagline">
            Luxury Hotel & Resort
          </span>

          <p>
            Experience unparalleled luxury and
            world-class hospitality at Grand Palace.
            Your comfort is our priority.
          </p>

          <div className="social-icons">

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>

          </div>
        </div>

        {/* Quick Links */}

        <div className="footer-col">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/rooms">Rooms</Link>
            </li>

            <li>
              <Link to="/facilities">Facilities</Link>
            </li>

            <li>
              <Link to="/gallery">Gallery</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Important Links */}

        <div className="footer-col">
          <h3>Important Links</h3>

          <ul>

            <li>
              <Link to="/about">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/contact">
                Contact Us
              </Link>
            </li>

            <li>
              <Link to="/privacy-policy">
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link to="/terms-conditions">
                Terms & Conditions
              </Link>
            </li>

            <li>
              <Link to="/contact#faq">
                FAQ
              </Link>
            </li>

          </ul>
        </div>

        {/* Newsletter */}

        <div className="footer-col">
          <h3>Contact Info</h3>

          <div className="footer-contact">

            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>Chennai, Tamil Nadu</span>
            </div>

            <div className="contact-item">
              <FaPhoneAlt className="contact-icon" />
              <a href="tel:+919876543210">
                +91 98765 43210
              </a>
            </div>

            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <a href="mailto:kirthikaruthran19@gmail.com">
                info@grandpalace.com
              </a>
            </div>

            <div className="contact-item">
              <FaClock className="contact-icon" />
              <span>Open 24 Hours</span>
            </div>

          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Grand Palace Hotel. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
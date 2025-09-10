import React, { useState, useEffect } from "react";
import {
  FaBars,
  FaTimes,
  FaUserCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [rightDropdownOpen, setRightDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll shrink effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <>
      {/* ===== Top Bar ===== */}
      <div className="top-bar">
        <div className="top-bar-container">
         
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* ===== Main Header ===== */}
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-container">
          {/* Logo */}
          <a href="/" className="logo-link">
            <img src="public/logoo ed.png" alt="Clinic Logo" className="logo" />
          </a>

          {/* Navigation */}
          <nav>
            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
              <li><a href="/">Home</a></li>

              {/* Services */}
              <li className="has-dropdown">
                <a href="#">Services ▾</a>
                <ul className="dropdown-menu">
                  <li><a href="#">Services</a></li>
                  <li><a href="#">Services Details</a></li>
                </ul>
              </li>

              {/* Team */}
              <li className="has-dropdown">
                <a href="#">Team ▾</a>
                <ul className="dropdown-menu">
                  <li><a href="#">Team</a></li>
                  <li><a href="#">Team Details</a></li>
                </ul>
              </li>

              {/* Blog */}
              <li className="has-dropdown">
                <a href="#">Blog ▾</a>
                <ul className="dropdown-menu">
                  <li><a href="#">Blog Grid</a></li>
                  <li><a href="#">Blog Sidebar</a></li>
                  <li><a href="#">Blog Details</a></li>
                </ul>
              </li>

              {/* About Dropdown */}
              <li className="has-dropdown">
                <a href="#">About ▾</a>
                <ul className="dropdown-menu">
                  <li><a href="#">About Us</a></li>
                  <li><a href="#">Appointment</a></li>
                  <li><a href="#">Price Table</a></li>
                  <li><a href="#">Patient Info</a></li>
                  <li><a href="#">Testimonials</a></li>
                  <li><a href="#">FAQs</a></li>
                  <li><a href="#">Coming Soon</a></li>
                  <li><a href="#">Under Construction</a></li>
                </ul>
              </li>

              <li><a href="#">Contact</a></li>
            </ul>
          </nav>

          {/* Right Section */}
          <div className="right-section">
            <a href="#" className="appointment-btn">Book Appointment</a>

            {/* Profile Dropdown */}
            <div className="dropdown-right">
              <button
                className="dropdown-toggle"
                onClick={() => setRightDropdownOpen(!rightDropdownOpen)}
              >
                <FaUserCircle />
              </button>
              <ul className={`dropdown-menu-right ${rightDropdownOpen ? "show" : ""}`}>
                <li><a href="#">Profile</a></li>
                <li><a href="#">Settings</a></li>
                <li><a href="#">Logout</a></li>
              </ul>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* ===== Left Drawer for Mobile ===== */}
        {menuOpen && (
          <>
            <div className="mobile-drawer">
              <img src="/public/logoo.png" alt="Clinic Logo" className="drawer-logo" />
              <p className="drawer-text">
                ClinicMaster is a modern and responsive Bootstrap HTML template
                designed for health and medical websites. Ideal for clinics,
                hospitals, and healthcare professionals seeking a professional
                online presence with an elegant and user-friendly design.
              </p>
              <div className="drawer-contact">
                <p><FaMapMarkerAlt /> NUST, Kashmir Highway</p>
                <p><FaEnvelope /> shayanwol19@gmail.com</p>
                <p><FaPhoneAlt /> 0334-8582082</p>
              </div>
            </div>
            <div className="overlay" onClick={() => setMenuOpen(false)} />
          </>
        )}
      </header>
    </>
  );
}

export default Header;
 
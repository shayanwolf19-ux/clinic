import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaUserCircle, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [rightDropdownOpen, setRightDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll shrink effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ===== Top Bar ===== */}
      <div className="top-bar">
        <div className="top-bar-container">
          <div className="contact-info">
            <span><FaPhoneAlt /> +92 300 1234567</span>
            <span><FaEnvelope /> info@yourclinic.com</span>
          </div>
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
            <img src="/logo.png" alt="Logo" className="logo" />
          </a>

          {/* Navigation */}
          <nav>
            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
              <li><a href="/">Home</a></li>
              <li className="has-dropdown">
                <a href="#">Services ▾</a>
                <ul className="dropdown-menu">
                  <li><a href="#">Consultation</a></li>
                  <li><a href="#">Diagnostics</a></li>
                  <li><a href="#">Therapy</a></li>
                  <li><a href="#">Emergency Care</a></li>
                </ul>
              </li>
              <li><a href="#">Doctors</a></li>
              <li><a href="#">Departments</a></li>
              <li><a href="#">About</a></li>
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
              <ul
                className={`dropdown-menu-right ${
                  rightDropdownOpen ? "show" : ""
                }`}
              >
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

        {/* Dark overlay for mobile */}
        {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}
      </header>
    </>
  );
}

export default Header;

import React from "react";
import { FaPaperPlane, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      {/* ====== Footer Head ====== */}
      <div className="footer-head">
        <div className="container">
          <div className="row">
            <div className="col-left">
              <h4 className="footer-logo">Clinic</h4>
            </div>
            <div className="col-right">
              <ul className="social-links">
                <li><a href="#"><FaFacebookF /></a></li>
                <li><a href="#"><FaTwitter /></a></li>
                <li><a href="#"><FaInstagram /></a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ====== Footer Middle ====== */}
      <div className="footer-middle">
        <div className="container">
          <div className="row fm-inner">
            <div className="col-left">
              <h2 className="title">Important Updates Waiting for you</h2>
              <p>Get our latest and best contents right into your inbox</p>
            </div>
            <div className="col-right">
              <form className="subscribe-form">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  required
                />
                <button type="submit">
                  <span className="btn-text">Subscribe Now</span>
                  <span className="btn-icon"><FaPaperPlane /></span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ====== Footer Bottom ====== */}
      <div className="footer-bottom">
        <div className="container row">
          <div className="col-left">
            <p>© 2025 Clinic. All rights reserved.</p>
          </div>
          <div className="col-right">
            <ul className="footer-links">
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

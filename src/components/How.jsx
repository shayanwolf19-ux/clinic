import React from "react";
import {
  FaClock,
  FaStethoscope,
  FaUserMd,
  FaFileInvoiceDollar,
} from "react-icons/fa";
import "./How.css";

function How() {
  return (
    <section className="how-section">
      {/* Left Side - Text */}
      <div className="how-left">
        <h2 className="how-heading">How It Works</h2>
        <p className="how-text">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout.
        </p>

        <div className="how-steps">
          <div className="step">
            <FaClock className="step-icon" /> <span>Book Appointment</span>
          </div>
          <div className="step">  
            <FaStethoscope className="step-icon" /> <span>Conduct Checkup</span>
          </div>
          <div className="step">
            <FaUserMd className="step-icon" /> <span>Perform Treatment</span>
          </div>
          <div className="step">
            <FaFileInvoiceDollar className="step-icon" />{" "}
            <span>Prescribe & Payment</span>
          </div>
        </div>
      </div>

      {/* Right Side - Stats only */}
      <div className="how-right">
        <div className="stats-box">
          <div className="stat">
            <span className="stat-number">180+</span>
            <h3 className="stat-title">Specialists</h3>
          </div>
          <div className="stat">
            <span className="stat-number">45K</span>
            <h3 className="stat-title">Happy Patients</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default How;

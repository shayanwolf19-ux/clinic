import React from "react";
import "./services.css";
import { FaHeartbeat, FaStethoscope, FaTooth, FaVials, FaEye, FaBrain, FaBone, FaHospital } from "react-icons/fa";

function Services() {
  return (
    <div className="services-container">
      <h2 className="services-heading">
        Start Feeling Your Best – Explore Our Wellness Services
      </h2>
      <div className="services-grid">
        <div className="service-card">
          <FaHeartbeat className="service-icon" />
          <h3>Angioplasty</h3>
          <p>Advanced heart care treatment with minimally invasive procedures.</p>
        </div>
        <div className="service-card">
          <FaStethoscope className="service-icon" />
          <h3>Cardiology</h3>
          <p>Expert care for heart conditions and cardiovascular health.</p>
        </div>
        <div className="service-card">
          <FaTooth className="service-icon" />
          <h3>Dental</h3>
          <p>Comprehensive dental care to keep your smile healthy.</p>
        </div>
        <div className="service-card">
          <FaVials className="service-icon" />
          <h3>Endocrinology</h3>
          <p>Specialized care for hormone-related health issues.</p>
        </div>
        <div className="service-card">
          <FaEye className="service-icon" />
          <h3>Eye Care</h3>
          <p>Complete vision and eye health services for all ages.</p>
        </div>
        <div className="service-card">
          <FaBrain className="service-icon" />
          <h3>Neurology</h3>
          <p>Advanced treatments for brain and nervous system disorders.</p>
        </div>
        <div className="service-card">
          <FaBone className="service-icon" />
          <h3>Orthopedics</h3>
          <p>Bone, joint, and muscle treatments for all conditions.</p>
        </div>
        <div className="service-card">
          <FaHospital className="service-icon" />
          <h3>RMI</h3>
          <p>World-class medical care with trusted specialists.</p>
        </div>
      </div>
    </div>
  );
}

export default Services;

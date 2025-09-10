import React from "react";
import "./services.css";
import {
  FaHeartbeat,
  FaStethoscope,
  FaTooth,
  FaVials,
  FaEye,
  FaBrain,
  FaBone,
  FaHospital,
} from "react-icons/fa";

function Services() {
  return (
    <div className="services-container">
      <h2 className="services-heading">
        Start Feeling Your Best – Explore Our Wellness Services
      </h2>
      <div className="services-grid">
        <div className="service-card">
          <FaHeartbeat className="service-icon" />
          <div className="service-bg-icon"><FaHeartbeat /></div>
          <h3>Angioplasty</h3>
          <p>Advanced heart care treatment with minimally invasive procedures.</p>
          <span className="service-extra">Safe · Reliable · Modern</span>
        </div>

        <div className="service-card">
          <FaStethoscope className="service-icon" />
          <div className="service-bg-icon"><FaStethoscope /></div>
          <h3>Cardiology</h3>
          <p>Expert care for heart conditions and cardiovascular health.</p>
          <span className="service-extra">Personalized Heart Health</span>
        </div>

        <div className="service-card">
          <FaTooth className="service-icon" />
          <div className="service-bg-icon"><FaTooth /></div>
          <h3>Dental</h3>
          <p>Comprehensive dental care to keep your smile healthy.</p>
          <span className="service-extra">Smile with Confidence</span>
        </div>

        <div className="service-card">
          <FaVials className="service-icon" />
          <div className="service-bg-icon"><FaVials /></div>
          <h3>Endocrinology</h3>
          <p>Specialized care for hormone-related health issues.</p>
          <span className="service-extra">Balance & Wellness</span>
        </div>

        <div className="service-card">
          <FaEye className="service-icon" />
          <div className="service-bg-icon"><FaEye /></div>
          <h3>Eye Care</h3>
          <p>Complete vision and eye health services for all ages.</p>
          <span className="service-extra">Clear Vision Always</span>
        </div>

        <div className="service-card">
          <FaBrain className="service-icon" />
          <div className="service-bg-icon"><FaBrain /></div>
          <h3>Neurology</h3>
          <p>Advanced treatments for brain and nervous system disorders.</p>
          <span className="service-extra">Mind & Nerve Care</span>
        </div>

        <div className="service-card">
          <FaBone className="service-icon" />
          <div className="service-bg-icon"><FaBone /></div>
          <h3>Orthopedics</h3>
          <p>Bone, joint, and muscle treatments for all conditions.</p>
          <span className="service-extra">Strong Bones, Strong You</span>
        </div>

        <div className="service-card">
          <FaHospital className="service-icon" />
          <div className="service-bg-icon"><FaHospital /></div>
          <h3>RMI</h3>
          <p>World-class medical care with trusted specialists.</p>
          <span className="service-extra">Trusted Healthcare</span>
        </div>
      </div>
    </div>
  );
}

export default Services;

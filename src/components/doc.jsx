import React from "react";
import "./doc.css";

function Doc() {
  return (
    <div className="doc-layout">
      {/* Left Side - Doctor Image with Floating Cards */}
      <div className="doc-image-side">
        <div className="dz-media">
          {/* <img
            src="/doctor-main.webp"
            alt="Doctor"
            className="main-doctor-img"
          /> */}
        </div>

        {/* Floating Video Call Support */}
        <div className="video-support-card">
          <div className="widget-content">Video Call Support</div>
          <div className="widget-media">
            <img
              src="public/dd.04.1.jpg"
              alt="Doctor Video"
              className="video-img"
            />
          </div>

          {/* Call Controls */}
          <div className="call-widget">
            <button>📷</button>
            <button>💬</button>
            <button className="active">📞</button>
            {/* <button>🎤</button> */}
            <button>🎥</button>
          </div>
        </div> 
        

        {/* Floating Open Hours */}
        <div className="timing-card">
          <h4 className="timing-title">Open Hours</h4>
          <ul>
            <li>Monday <strong>09:30 - 07:30</strong></li>       
            <li>Tuesday <strong>09:30 - 07:30</strong></li>
            <li>Wednesday <strong>09:30 - 07:30</strong></li>
            <li>Thursday <strong>09:30 - 07:30</strong></li>
            <li>Friday <strong>09:30 - 07:30</strong></li>
            <li>Saturday <strong>09:30 - 07:30</strong></li>
          </ul>
        </div>
      </div>

      {/* Right Side Content */}
      <div className="doc-content-side">
        <div className="doc-glass-card">
          <h1 className="card-title">
            World Class Patient Facilities Designed for You
          </h1>
          <p className="card-subtitle">
            Experience the future of healthcare. Our state-of-the-art facilities are
            equipped with the latest technology, ensuring you receive the world's
            best quality treatment. Here, cutting-edge tools meet unparalleled
            expertise, providing a comfortable and effective path to optimal health.
          </p>

          <ul className="facility-list">
            <li>Comprehensive Specialties</li>
            <li>Research and Development</li>
            <li>Emergency Services</li>
            <li>Advanced Imaging Services</li>
            <li>Intensive Care Units (ICUs)</li>
            <li>Rehabilitation Services</li>
            <li>Telemedicine Facilities</li>
            <li>Patient-Centric Approach</li>
            <li>Multidisciplinary Team</li>
            <li>Health Information Technology</li>
          </ul>

          <div className="card-buttons">
            <button className="btn primary-btn">Appointment</button>
            <button className="btn secondary-btn">Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Doc;
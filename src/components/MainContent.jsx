import React from "react";
import "./MainContent.css";

const MainContent = () => {
  return (
    <main className="main-content">
      <div className="container">
        {/* Left Section */}
        <div className="content-left">
          <span className="vertical-badge">24/7 EMERGENCY SERVICE</span>

          <h1 className="hero-title">
            Medical &amp; <br />
            Health Care <span className="highlight">Services</span>
            
            <p className="hero-text">
            Your health is our top priority. Schedule an appointment with us today.
          </p>
          <img
              src="public/DDFP01.2.jpg"
              alt="decoration"
              className="line-decor"
              
            />
          </h1>

          

          <div className="btn-group">
            <a href="/appointment" className="btn primary-btn">
              Appointment →
            </a>
            <a href="/contact-us" className="btn primary-btn">
              Contact Us →
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="content-right">
          <div className="hero-image-wrapper">
            <img
              src="public/page 1 doc.png"
              alt="Healthcare facility"
              className="hero-image"
            />

            {/* Floating Circle Decoration */}
            <div className="circle circle1"></div>
            <div className="circle circle2"></div>
            <div className="circle circle3"></div>

            {/* Floating Widgets */}
            <div className="widget widget-avatars">
              <div className="avatars">
                <img src="/public/dd.04.1.jpg" alt="avatar" />
                <img src="/public/dd.04.2.jpg" alt="avatar" />
                <img src="/public/dd.04.3.jpg" alt="avatar" />
                <img src="/public/dd.04.4-.jpg" alt="avatar" />
              </div>
              <p><span className="highlight">150k</span> Patient recovers</p>
            </div>

            <div className="widget widget-progress">
              <div className="progress-circle">82%</div>
              <p>Successfully diagnosis</p>
            </div>

            {/* <div className="widget widget-doctor">
              <div className="doctor-info">
                <img src="/avatar5.webp" alt="doctor" />
                <div>
                  <h6>Dr. Natali Jackson</h6>
                  <span>⭐⭐⭐⭐⭐</span>
                </div>
              </div>
              <p>
                “It is a long established fact that a reader will be distracted
                by the readable content.”
              </p>
            </div> */}

           <div className="widget widget-contact">
  <div className="widget-icon">
    <img src="/ddfp01.3.jpg" alt="support" onError={(e) => e.target.style.display = "none"} />
  </div>
  <div className="widget-body">
    <h6>Have a Question?</h6>
    <a href="mailto:info@example.com">info@example.com</a>
  </div>
</div>
 <div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;

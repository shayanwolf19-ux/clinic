import React from "react";
import { FiMapPin, FiPhone, FiMail, FiClock, FiArrowRight } from "react-icons/fi";
import "./ContactSection.css";

const ContactSection = () => {
  return (
      <section className="contact-section">
      {/* Map Background */}
      <div className="map-wrapper">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d28891.193971348785!2d75.8546432!3d25.1559936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1719221707984!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Clinic Map"
        ></iframe>
      </div>

      {/* Sidebar Card */}
      <div className="contact-info">
        <div className="section-head">
          <h2>Contact Us</h2>
        </div>

        <div className="info-item">
          <span className="icon"><FiMapPin /></span>
          <div>
            <h5>Address</h5>
            <p>Nust, Kashmir Highway, Pakistan</p>
          </div>
        </div>
       <div className="info-item">
          <span className="icon"><FiPhone /></span>
          <div>
            <h5>Call Us</h5>
            <p><a href="tel:+923348582082">+92 334 8582082</a></p>
          </div>
        </div>

        <div className="info-item">
          <span className="icon"><FiMail /></span>
          <div>
            <h5>Email</h5>
            <p><a href="mailto:email@domain.com">email@domain.com</a></p>
          </div>
        </div>

        <div className="info-item">
          <span className="icon"><FiClock /></span>
          <div>
            <h5>Opening Hours</h5>
            <p>Mon–Thu: 8:00am – 5:00pm <br /> Fri: 8:00am – 1:00pm</p>
          </div>
        </div>

        {/* Appointment Button */}
        <a href="/appointment" className="appointment-btn">
          <FiArrowRight /> Appointment
        </a>
      </div>
    </section>
  );
};

export default ContactSection;

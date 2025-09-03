import React from "react";
import "./AppointmentForm.css";

function AppointmentForm() {
  return (
    <div className="appointment-page">
      {/* Left side doctor image */}
      <div className="doctor-side">
        <img
          src="/public/doctor-nurses-special-equipment.jpg" // 👈 apna doctor image ka path dalna (public folder me)
          alt="Doctor"
          className="doctor-img"
        />
        
      </div>

      {/* Right side appointment form */}
      <div className="form-side">
        <h2>Make an Appointment</h2>
        <p>Apply for the treatment</p>

        <form className="appointment-form">
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone Number" required />
          <input type="text" placeholder="Cardiology" />
          <textarea placeholder="Message"></textarea>

          <button type="submit" className="appointment-btn">
            Make Appointment ➡
          </button>
        </form>
      </div>
    </div>
    
  );
}

export default AppointmentForm;

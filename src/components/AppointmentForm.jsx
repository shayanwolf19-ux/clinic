import React, { useState } from "react";
import "./AppointmentForm.css";

function AppointmentForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    day: "",
    month: "",
    year: "",
    gender: "",
    phoneNumber: "",
    streetAddress: "",
    streetAddress2: "",
    city: "",
    stateProvince: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="appointment-page">
      {/* Left side card instead of just image */}
      <div className="doctor-side">
        <div className="info-card">
          <h2>Online Doctor Appointment Form</h2>
          <p>
            An online doctor appointment form is used by medical practices
            to schedule medical appointments through the practice website.
          </p>
          <button className="appointment-btn">
            Have an Online Appointment
          </button>
        </div>
      </div>

      {/* Right side appointment form */}
      <div className="form-side">
        <h2 className="form-title">Doctor Appointment Request Form</h2>
        <p className="form-subtitle">
          Fill the form below and we will get back soon to you for more updates and plan your appointment.
        </p>

        <form className="appointment-form" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-group">
            <label>Name</label>
            <div className="grid-2">
              <div className="form-field">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
                <label className="field-label">First Name</label>
              </div>
              <div className="form-field">
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
                <label className="field-label">Last Name</label>
              </div>
            </div>
          </div>

          {/* Date of Birth */}
          <div className="form-group">
            <label>Date of Birth</label>
            <div className="grid-3">
              <div className="form-field">
                <select
                  name="day"
                  value={formData.day}
                  onChange={handleInputChange}
                >
                  <option value="">Day</option>
                  {[...Array(31)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
                <label className="field-label">Day</label>
              </div>
              <div className="form-field">
                <select
                  name="month"
                  value={formData.month}
                  onChange={handleInputChange}
                >
                  <option value="">Month</option>
                  {[
                    "January","February","March","April","May","June",
                    "July","August","September","October","November","December"
                  ].map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <label className="field-label">Month</label>
              </div>
              <div className="form-field">
                <select
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                >
                  <option value="">Year</option>
                  {Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i).map(
                    (y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    )
                  )}
                </select>
                <label className="field-label">Year</label>
              </div>
            </div>
          </div>

          {/* Gender + Phone */}
          <div className="grid-2">
            <div className="form-group">
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
              >
                <option value="">Please Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="(000) 000-0000"
                value={formData.phoneNumber}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Address */}
          <div className="form-group">
            <label>Address</label>
            <div className="form-field">
              <input
                type="text"
                name="streetAddress"
                value={formData.streetAddress}
                onChange={handleInputChange}
              />
              <label className="field-label">Street Address</label>
            </div>
            <div className="form-field">
              <input
                type="text"
                name="streetAddress2"
                value={formData.streetAddress2}
                onChange={handleInputChange}
              />
              <label className="field-label">Street Address Line 2</label>
            </div>
            <div className="grid-2">
              <div className="form-field">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                />
                <label className="field-label">City</label>
              </div>
              <div className="form-field">
                <input
                  type="text"
                  name="stateProvince"
                  value={formData.stateProvince}
                  onChange={handleInputChange}
                />
                <label className="field-label">State / Province</label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-submit">
            <button type="submit">Submit Request</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AppointmentForm;

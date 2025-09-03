import React from "react";
import { CheckCircle } from "lucide-react";
import "./careneeds.css"; // 👈 import CSS file

function Careneeds() {
           return (
    <div className="care-container">
      <div className="care-grid">
        
        {/* Left Side - only image now */}
        <div className="care-left">
          <img
            src="/public/doc and patient.png" 
            alt="Healthcare"
            className="care-image"
          />
           <div className="exp-card">
      <div className="exp-widget">
        <span className="exp-number">20+</span>
        <h3 className="exp-title">
          Years <br /> Experienced
        </h3>
      </div>
    </div>
        </div>

        {/* Right Side - Heading + Cards */}
        <div className="care-right">
          <h2 className="care-title">
            Why choose us for your healthcare needs
          </h2>

          <div className="care-cards">
            <div className="care-card">
              <CheckCircle className="care-icon" />
              <p>Most Experience</p>
            </div>

            <div className="care-card">
              <CheckCircle className="care-icon" />
              <p>Seamless Care</p>
            </div>  
            <div className="care-card">
              <CheckCircle className="care-icon" />
              <p>The Right Answer</p>
            </div>

            <div className="care-card">
              <CheckCircle className="care-icon" />
              <p>Unparalleled Expertise</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Careneeds;

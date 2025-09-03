import React from "react";
import "./employ.css"; // CSS file

const doctors = [
  {
    name: "Nashid Martines",
    specialty: "Cardiac Surgery",
    image: "/public/doc 1.jpg",
    link: "/team-detail",
    socials: {
      linkedin: "https://www.linkedin.com/showcase/dexignzone",
      instagram: "https://www.instagram.com/dexignzone",
      facebook: "https://www.facebook.com/dexignzone",
      twitter: "https://x.com/dexignzone",
      youtube: "https://www.youtube.com/@dexignzone",
    },
  },
  {
    name: "Emilio Duarte",
    specialty: "Pediatric Clinic",
    image: "/public/doc 2.jpg",
    link: "/team-detail",
    socials: {
      linkedin: "https://www.linkedin.com/showcase/dexignzone",
      instagram: "https://www.instagram.com/dexignzone",
      facebook: "https://www.facebook.com/dexignzone",
      twitter: "https://x.com/dexignzone",
      youtube: "https://www.youtube.com/@dexignzone",
    },
  },
  {
    name: "Rihana Roy",
    specialty: "Gynecology",
    image: "/public/doc 3.jpg",
    link: "/team-detail",
    socials: {
      linkedin: "https://www.linkedin.com/showcase/dexignzone",
      instagram: "https://www.instagram.com/dexignzone",
      facebook: "https://www.facebook.com/dexignzone",
      twitter: "https://x.com/dexignzone",
      youtube: "https://www.youtube.com/@dexignzone",
    },
  },
  {
    name: "Santiago Rivas",
    specialty: "Cardiac Surgery",
    image: "/public/doc 4.jpg",
    link: "/team-detail",
    socials: {
      linkedin: "https://www.linkedin.com/showcase/dexignzone",
      instagram: "https://www.instagram.com/dexignzone",
      facebook: "https://www.facebook.com/dexignzone",
      twitter: "https://x.com/dexignzone",
      youtube: "https://www.youtube.com/@dexignzone",
    },
  },
];

function Employ() {
  return (
    <section className="employ-section">
      <div className="container">
        {/* Section Heading */}
        <div className="section-head">
          <h2>
            We Employ only <br /> Specialists
          </h2>
          <a className="view-all-btn" href="/team">
            View All <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        {/* Cards */}
        <div className="cards-container">
          {doctors.map((doctor, index) => (
            <div key={index} className="card">
              <div className="card-img">
                <img src={doctor.image} alt={doctor.name} />
                {/* Appointment button hidden until hover */}
                <a className="appointment-btn" href="/appointment">
                  <i className="fa-solid fa-calendar-days"></i> Appointment Now
                </a>
              </div>

              <div className="card-content">
                <h3>
                  <a href={doctor.link}>{doctor.name}</a>
                </h3>
                <span>{doctor.specialty}</span>
                <a className="detail-btn" href={doctor.link}>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>

                {/* Socials */}
                <ul className="dz-social">
                  <li>
                    <a href={doctor.socials.linkedin} target="_blank" rel="noreferrer">
                      <i className="fa-brands fa-linkedin"></i>
                    </a>
                  </li>
                  <li>
                    <a href={doctor.socials.instagram} target="_blank" rel="noreferrer">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                  </li>
                  <li>
                    <a href={doctor.socials.facebook} target="_blank" rel="noreferrer">
                      <i className="fa-brands fa-facebook-f"></i>
                    </a>
                  </li>
                  <li>
                    <a href={doctor.socials.twitter} target="_blank" rel="noreferrer">
                      <i className="fa-brands fa-x-twitter"></i>
                    </a>
                  </li>
                  <li>
                    <a href={doctor.socials.youtube} target="_blank" rel="noreferrer">
                      <i className="fa-brands fa-youtube"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Employ;

import React, { useState } from "react";
import { FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import "./Faq.css";

function Faq() {
  // Open the first item by default
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      q: "How much do you charge for pedicure?",
      a: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its. The point of using Lorem Ipsum is that it has a more-or-less normal distribution",
    },
    {
      q: "What types of treatments do you offer?",
      a: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its. The point of using Lorem Ipsum is that it has a more-or-less normal distribution",
    },
    {
      q: "How do I book my appointment?",
      a: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its. The point of using Lorem Ipsum is that it has a more-or-less normal distribution",
    },
    {
      q: "Can I cancel my appointment?",
      a: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its. The point of using Lorem Ipsum is that it has a more-or-less normal distribution",
    },
  ];

  const toggle = (i) => setActiveIndex(activeIndex === i ? null : i);

  return (
    <section className="content-inner faq-section">
      <div className="faq-container">
        {/* LEFT */}
        <div className="faq-left">
          <div className="section-head">
            <h2 className="title">Frequently Asked Questions</h2>
            <p>
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout.
            </p>
          </div>

          <div className="accordion dz-accordion style-1">
            {faqs.map((item, i) => {
              const open = activeIndex === i;
              return (
                <div
                  className={`accordion-item ${open ? "active" : ""}`}
                  key={i}
                >
                  <h2 className="accordion-header">
                    <button
                      type="button"
                      className={`accordion-button ${open ? "" : "collapsed"}`}
                      aria-expanded={open}
                      onClick={() => toggle(i)}
                    >
                      {item.q}
                    </button>
                  </h2>

                  {/* ✅ Always render, just toggle class */}
                  <div className={`accordion-collapse ${open ? "show" : ""}`}>
                    <div className="accordion-body">{item.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT */}
        <div className="faq-right">
          <div className="content-media">
            <div className="dz-media">
              {/* ✅ Correct image path (from public/) */}
              <img src="/scopeeeee.png" alt="FAQ Visual" />
            </div>

            {/* Floating widget + button */}
            <div className="item1">
              <div className="info-widget">
                <div className="widget-media">
                  <i className="dz-ring">
                    <FaPhoneAlt />
                  </i>
                </div>

                <div className="simple-card">
                  <h6 className="card-title">Contact us</h6>
                  <a className="card-link" href="tel:+923348582082">
                    +92 334 8582082
                  </a>
                  <a className="appointment-btn" href="/appointment">
                    Book Appointment
                  </a>
                </div>
              </div>

              {/* Optional second button (keep commented if not needed) */}
              {/*
              <a className="faq-btn" href="/appointment">
                <span className="w-100">Appointment</span>
                <span className="right-icon">
                  <FaArrowRight />
                </span>
              </a>
              */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;

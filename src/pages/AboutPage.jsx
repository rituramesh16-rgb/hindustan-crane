// src/pages/AboutPage.jsx

import "../styles/About.css";

import {
  ShieldCheck,
  Headphones,
  ClipboardCheck,
  Award
} from "lucide-react";

function AboutPage() {

  return (

    <section className="about-page">

      <div className="about-wrapper">

        {/* LEFT SIDE */}

        <div className="about-left">

          <span className="about-mini-title">
            ABOUT US
          </span>

          <div className="about-line"></div>

          <h1>
            32 Years of Trusted
            <br />
            Crane Service Excellence
          </h1>

          <div className="about-small-line"></div>

          <p>
            Hindustan Crane Services has been delivering reliable crane rental and
            heavy lifting solutions for more than 32 years across industrial,
            construction, and infrastructure projects.
          </p>

          <p>
            Founded by Goutham Kumar, the company was built through hard work,
            passion, dedication, and a strong commitment to trustworthy service.
          </p>

          <p>
            Over the decades, Hindustan Crane Services has earned the confidence of
            clients by maintaining quality service, experienced operators, advanced
            equipment, and timely project execution.
          </p>

          {/* STATS */}

          <div className="about-stats">

            <div className="stat-item">

              <Award className="stat-icon" />

              <div>
                <h3>32+</h3>
                <span>Years Experience</span>
              </div>

            </div>

            <div className="stat-divider"></div>

            <div className="stat-item">

              <ClipboardCheck className="stat-icon" />

              <div>
                <h3>1000+</h3>
                <span>Projects Completed</span>
              </div>

            </div>

            <div className="stat-divider"></div>

            <div className="stat-item">

              <Headphones className="stat-icon" />

              <div>
                <h3>24/7</h3>
                <span>Service Support</span>
              </div>

            </div>

            <div className="stat-divider"></div>

            <div className="stat-item">

              <ShieldCheck className="stat-icon" />

              <div>
                <h3>Safety</h3>
                <span>Our Priority</span>
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="about-right">

          <div className="founder-card">

            <div className="founder-overlay"></div>

            <img
              src="/images/founder.jpg"
              alt="Founder"
              className="founder-image"
            />

            <h2>Goutham Kumar</h2>

            <div className="founder-line"></div>

            <p>Founder & Managing Director</p>

          </div>

        </div>

      </div>

    </section>

  );
}

export default AboutPage;
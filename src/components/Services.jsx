// src/components/Services.jsx

import "../styles/Services.css";

import { Link } from "react-router-dom";

function Services() {

  return (

    <section className="services" id="services">

      <h2>Our Services</h2>

      <div className="services-grid">

        {/* MANLIFT */}

        <div className="service-card">

          <img
            src="/images/man1.jpg"
            alt="Manlift"
          />

          <h3>Manlift</h3>

          <p>
            Professional manlift rental services for industrial and construction projects.
          </p>

          <Link
            to="/manlift"
            className="service-btn"
          >
            View Details
          </Link>

        </div>

        {/* FORKLIFT */}

        <div className="service-card">

          <img
            src="/images/fork1.jpg"
            alt="Forklift"
          />

          <h3>Forklift</h3>

          <p>
            Reliable forklift rental solutions for warehouses and heavy lifting operations.
          </p>

          <Link
            to="/forklift"
            className="service-btn"
          >
            View Details
          </Link>

        </div>

        {/* TELESCOPIC CRANE */}

        <div className="service-card">

          <img
            src="/images/crane1.jpg"
            alt="Telescopic Crane"
          />

          <h3>Telescopic Cranes</h3>

          <p>
            High capacity mobile cranes for heavy lifting and infrastructure projects.
          </p>

          <Link
            to="/telescopic-crane"
            className="service-btn"
          >
            View Details
          </Link>

        </div>

      </div>

    </section>

  );
}

export default Services;
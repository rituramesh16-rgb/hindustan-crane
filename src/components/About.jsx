import "../styles/About.css";

function About() {
  return (

    <section className="about" id="about">

      {/* LEFT SIDE */}

      <div className="about-left">

        <div className="about-main-image">

          <img
            src="/images/about.jpg"
            alt="Hindustan Crane Services"
          />

        </div>

        <div className="founder-card">

          <img
            src="/images/founder.jpg"
            alt="Founder"
            className="founder-img"
          />

          <div className="founder-info">

            <h3>Goutham Kumar</h3>

            <p>Founder & Managing Director</p>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="about-content">

        <h2>
          32 Years of Trusted Crane Service Excellence
        </h2>

        <p>
          Hindustan Crane Services has been delivering trusted
          crane rental and heavy lifting solutions for more
          than 32 years.
        </p>

        <p>
          Founded by Goutham Kumar, the company was built
          through hard work, passion, dedication, and a strong
          commitment to trustworthy service.
        </p>

        <p>
          With decades of experience in the lifting industry,
          we continue to provide safe, reliable, and professional
          crane services for construction, infrastructure,
          factory shifting, and industrial projects.
        </p>

        <div className="about-points">

          <div className="point">
            ✔ 32+ Years Experience
          </div>

          <div className="point">
            ✔ Trusted By Clients
          </div>

          <div className="point">
            ✔ Professional Operators
          </div>

          <div className="point">
            ✔ Safe Heavy Lifting
          </div>

          <div className="point">
            ✔ Modern Crane Fleet
          </div>

          <div className="point">
            ✔ 24/7 Service Support
          </div>

        </div>

      </div>

    </section>

  );
}

export default About;
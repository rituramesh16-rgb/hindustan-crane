// src/components/Projects.jsx

import "../styles/Projects.css";

function Projects() {

  return (

    <section className="projects" id="projects">

      <h2>Our Projects</h2>

      <div className="projects-grid">

        {/* PROJECT 1 */}

        <div className="project-card">

          <img
            src="/images/windmill.jpg"
            alt="Windmill Project"
          />

          <div className="project-content">

            <h3>Windmill Installation</h3>

            <p>
              Heavy lifting support for windmill erection and turbine installation.
            </p>

          </div>

        </div>

        {/* PROJECT 2 */}

        <div className="project-card">

          <img
            src="/images/crane1.jpg"
            alt="Tower Crane"
          />

          <div className="project-content">

            <h3>Tower Crane Erection</h3>

            <p>
              Professional tower crane erection for high-rise construction projects.
            </p>

          </div>

        </div>

        {/* PROJECT 3 */}

        <div className="project-card">

          <img
            src="/images/railway.jpg"
            alt="Railway Work"
          />

          <div className="project-content">

            <h3>Railway Projects</h3>

            <p>
              Crane operations and heavy lifting support for railway infrastructure.
            </p>

          </div>

        </div>

        {/* PROJECT 4 */}

        <div className="project-card">

          <img
            src="/images/metro.jpg"
            alt="Metro Project"
          />

          <div className="project-content">

            <h3>Metro Construction</h3>

            <p>
              Reliable lifting solutions for metro rail and station construction.
            </p>

          </div>

        </div>

        {/* PROJECT 5 */}

        <div className="project-card">

          <img
            src="/images/refinary.jpg"
            alt="Refinery"
          />

          <div className="project-content">

            <h3>Refinery Projects</h3>

            <p>
              Safe heavy equipment handling for refinery and industrial plants.
            </p>

          </div>

        </div>

        {/* PROJECT 6 */}

        <div className="project-card">

          <img
            src="/images/machinery.jpg"
            alt="Machinery"
          />

          <div className="project-content">

            <h3>Machinery Projects</h3>

            <p>
              End-to-end crane support for heavy machinery projects.
            </p>

          </div>

        </div>

      </div>

    </section>

  );
}

export default Projects;
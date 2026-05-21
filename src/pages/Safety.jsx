// src/pages/Safety.jsx

import "../styles/Safety.css";

function Safety() {

  return (

    <section className="safety-page">

      <div className="safety-wrapper">

        {/* LEFT */}

        <div className="safety-left">

          <span className="section-tag">
            SAFETY & QUALITY
          </span>

          <h1>
            Professional Safety Standards For Every Project
          </h1>

          <div className="yellow-line"></div>

          <p>
            Hindustan Crane Services follows strict operational
            and safety procedures to ensure every lifting project
            is completed with maximum efficiency and zero compromise.
          </p>

          <p>
            From certified operators to regular equipment inspections,
            every crane operation is executed with industry-standard
            safety protocols and precision planning.
          </p>

        </div>

        {/* RIGHT */}

        <div className="safety-right">

          <div className="safety-box">

            <h3>Equipment Inspection</h3>

            <p>
              Routine inspection and maintenance before every deployment.
            </p>

          </div>

          <div className="safety-box">

            <h3>Certified Operators</h3>

            <p>
              Experienced and trained professionals for safe operations.
            </p>

          </div>

          <div className="safety-box">

            <h3>Zero Compromise</h3>

            <p>
              Strict safety compliance followed for every project.
            </p>

          </div>

          <div className="safety-box">

            <h3>24/7 Support</h3>

            <p>
              Fast response and operational support at all times.
            </p>

          </div>

        </div>

      </div>

    </section>

  );
}

export default Safety;
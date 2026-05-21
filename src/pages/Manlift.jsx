import "../styles/Equipment.css";
import { HashLink } from "react-router-hash-link";

function Manlift() {
  return (
    <section className="equipment-page">

      <div className="equipment-container">

        <div className="back-btn">
          <HashLink smooth to="/#services">
            ← Back to Services
          </HashLink>
        </div>

        <h1>Man Lift</h1>

        <p>
          Professional manlift rental services for industrial and construction projects.
        </p>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Sl No</th>
                <th>Make</th>
                <th>Model</th>
                <th>Working Height</th>
                <th>No. of Equipment</th>
                <th>Platform Capacity</th>
                <th>Fuel Type</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>1</td>
                <td>Talfingr</td>
                <td>P240T</td>
                <td>24 Meter</td>
                <td>4</td>
                <td>24m</td>
                <td>Diesel</td>
              </tr>

              <tr>
                <td>2</td>
                <td>Pal Finger</td>
                <td>GKS 350</td>
                <td>35 Meter</td>
                <td>1</td>
                <td>35m</td>
                <td>Diesel</td>
              </tr>

              <tr>
                <td>3</td>
                <td>Genie</td>
                <td>45M</td>
                <td>45 Meter</td>
                <td>1</td>
                <td>45m</td>
                <td>Diesel</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default Manlift;
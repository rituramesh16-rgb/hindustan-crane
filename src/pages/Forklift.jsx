import "../styles/Equipment.css";
import { HashLink } from "react-router-hash-link";

function Forklift() {
  return (
    <section className="equipment-page">

      <div className="equipment-container">

        <div className="back-btn">
          <HashLink smooth to="/#services">
            ← Back to Services
          </HashLink>
        </div>

        <h1>Forklift</h1>

        <p>
          Reliable forklift rental solutions for warehouses and heavy lifting operations.
        </p>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Sl No</th>
                <th>Make</th>
                <th>Model</th>
                <th>Capacity</th>
                <th>No. of Equipment</th>
                <th>Lift Height</th>
                <th>Fuel Type</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>1</td>
                <td>ACE</td>
                <td>AF 30D</td>
                <td>3 Ton</td>
                <td>3</td>
                <td>3 m</td>
                <td>Diesel</td>
              </tr>

              <tr>
                <td>2</td>
                <td>ACE</td>
                <td>AF 50D</td>
                <td>5 Ton</td>
                <td>2</td>
                <td>3.5 m</td>
                <td>Diesel</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default Forklift;
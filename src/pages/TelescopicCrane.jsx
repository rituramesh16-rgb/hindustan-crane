import "../styles/Equipment.css";
import { HashLink } from "react-router-hash-link";

function TelescopicCrane() {
  return (
    <section className="equipment-page">

      <div className="equipment-container">

        <div className="back-btn">
          <HashLink smooth to="/#services">
            ← Back to Services
          </HashLink>
        </div>

        <h1>Telescopic Cranes</h1>

        <p>
          High capacity mobile cranes for heavy lifting operations.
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
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>1</td>
                <td>XMG</td>
                <td>QY 25K</td>
                <td>25 Ton</td>
                <td>2</td>
              </tr>

              <tr>
                <td>2</td>
                <td>XMG</td>
                <td>XCT60_Y</td>
                <td>60 Ton</td>
                <td>2</td>
              </tr>

              <tr>
                <td>3</td>
                <td>SANY</td>
                <td>STC110T7-1</td>
                <td>110 Ton</td>
                <td>1</td>
              </tr>

              <tr>
                <td>4</td>
                <td>TEREX</td>
                <td>AC 200-1</td>
                <td>200 Ton</td>
                <td>1</td>
              </tr>

              <tr>
                <td>5</td>
                <td>SANY</td>
                <td>SAC220S</td>
                <td>220 Ton</td>
                <td>1</td>
              </tr>

              <tr>
                <td>7</td>
                <td>TEREX</td>
                <td>AC 500-2</td>
                <td>500 Ton</td>
                <td>1</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default TelescopicCrane;
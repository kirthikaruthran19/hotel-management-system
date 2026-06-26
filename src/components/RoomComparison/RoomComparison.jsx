import "./RoomComparison.css";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

function RoomComparison() {
  return (
    <section className="room-comparison-section">

      <div className="room-comparison-container">

        <h2 className="comparison-title">
          3. ROOM COMPARISON
        </h2>

        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>Room Type</th>
                <th>Price / Night</th>
                <th>Guests</th>
                <th>Size</th>
                <th>Free WiFi</th>
                <th>Breakfast</th>
                <th>AC</th>
                <th>TV</th>
                <th>Balcony</th>
                <th>Select Room</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>Single Room</td>
                <td>₹2500</td>
                <td>1</td>
                <td>20 m²</td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaTimesCircle className="no" /></td>
                <td>
                  <button className="select-btn">
                    SELECT
                  </button>
                </td>
              </tr>

              <tr>
                <td>Double Room</td>
                <td>₹3500</td>
                <td>2</td>
                <td>25 m²</td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaTimesCircle className="no" /></td>
                <td>
                  <button className="select-btn">
                    SELECT
                  </button>
                </td>
              </tr>

              <tr className="popular-row">
                <td>Deluxe Room</td>
                <td>₹4500</td>
                <td>2</td>
                <td>35 m²</td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td>
                  <button className="selected-btn">
                    SELECTED
                  </button>
                </td>
              </tr>

              <tr>
                <td>Suite Room</td>
                <td>₹7000</td>
                <td>4</td>
                <td>50 m²</td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td><FaCheckCircle className="yes" /></td>
                <td>
                  <button className="select-btn">
                    SELECT
                  </button>
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default RoomComparison;
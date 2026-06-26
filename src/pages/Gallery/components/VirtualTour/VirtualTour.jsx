import "./VirtualTour.css";
import { FaPlay } from "react-icons/fa";

function VirtualTour() {
  return (
    <section className="virtual-tour">

      <div className="tour-card">

        <div className="play-btn">
          <FaPlay />
        </div>

        <div className="tour-content">

          <h3>VIRTUAL TOUR</h3>

          <p>
            Explore Grand Palace Hotel from the comfort
            of your home.
          </p>

          <p>
            Take a 360° tour and experience our luxury
            in every detail.
          </p>

        </div>

        <button className="tour-btn">
          TAKE THE TOUR
        </button>

      </div>

    </section>
  );
}

export default VirtualTour;
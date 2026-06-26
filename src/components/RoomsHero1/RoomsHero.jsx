import "./RoomsHero.css";
import roomsBanner from "../../assets/images/rooms/rooms-banner.jpg";

function RoomsHero() {
  return (
    <section
      className="rooms-hero"
      style={{
        backgroundImage: `url(${roomsBanner})`,
      }}
    >
      <div className="rooms-hero-overlay">

        <div className="rooms-hero-content">

          <div className="hero-decoration">
            <span></span>
            <div className="diamond"></div>
            <span></span>
          </div>

          <h1>Our Rooms</h1>

          <div className="breadcrumb">
            <span>Home</span>
            <span className="separator">›</span>
            <span className="active">Rooms</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default RoomsHero;
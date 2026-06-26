import "./HotelStats.css";

function HotelStats() {
  return (
    <section className="stats-section">
      <div className="stats-container">

        <div className="stats-card">
          <h3>500+</h3>
          <p>Rooms</p>
        </div>

        <div className="stats-card">
          <h3>10K+</h3>
          <p>Guests</p>
        </div>

        <div className="stats-card">
          <h3>4.9★</h3>
          <p>Rating</p>
        </div>

        <div className="stats-card">
          <h3>25+</h3>
          <p>Years</p>
        </div>

      </div>
    </section>
  );
}

export default HotelStats;
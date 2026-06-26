import "./OurStory.css";
import lobbyImage from "../../../../assets/images/about/hotel-lobby.jpg";

function OurStory() {
  return (
    <section className="story-section">
      <div className="story-container">

        <div className="story-image-wrapper">
          <img
            src={lobbyImage}
            alt="Hotel Lobby"
            className="story-image"
          />
        </div>

        <div className="story-content">
          <h2 className="story-title">
            OUR STORY
          </h2>

          <p className="story-description">
            Grand Palace is a luxury hotel offering
            exceptional comfort, elegant accommodations
            and memorable experiences.
          </p>
        </div>

      </div>
    </section>
  );
}

export default OurStory;
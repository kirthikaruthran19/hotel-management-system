import "./GalleryHero.css";
import galleryHero from "../../../../assets/images/gallery/gallery-hero.jpg";

function GalleryHero() {
  return (
    <section
      className="gallery-hero"
      style={{
        backgroundImage: `url(${galleryHero})`,
      }}
    >
      <div className="gallery-overlay">

        <div className="gallery-content">

          <div className="gallery-badge">
            HOTEL GALLERY
          </div>

          <h1>
            Discover Luxury
            <span> In Every Frame</span>
          </h1>

          <div className="gallery-divider"></div>

          <div className="gallery-categories">
            <span>Rooms</span>
            <span>Dining</span>
            <span>Pool</span>
            <span>Spa</span>
            <span>Events</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default GalleryHero;
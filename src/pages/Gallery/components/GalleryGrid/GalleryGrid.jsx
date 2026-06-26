import "./GalleryGrid.css";

import roomImg from "../../../../assets/images/gallery/room.jpg";
import diningImg from "../../../../assets/images/gallery/dining.jpg";
import poolImg from "../../../../assets/images/gallery/pool.jpg";
import spaImg from "../../../../assets/images/gallery/spa.jpg";
import hallImg from "../../../../assets/images/gallery/hall.jpg";
import hotelImg from "../../../../assets/images/gallery/hotel.jpg";
import lobbyImg from "../../../../assets/images/gallery/lobby.jpg";
import gymImg from "../../../../assets/images/gallery/gym.jpg";

function GalleryGrid({ selectedCategory }) {

  const images = [
    {
      image: roomImg,
      category: "Rooms",
      title: "Luxury Room",
    },
    {
      image: diningImg,
      category: "Dining",
      title: "Fine Dining",
    },
    {
      image: poolImg,
      category: "Pool",
      title: "Swimming Pool",
    },
    {
      image: spaImg,
      category: "Spa",
      title: "Luxury Spa",
    },
    {
      image: hallImg,
      category: "Events",
      title: "Conference Hall",
    },
    {
      image: hotelImg,
      category: "Rooms",
      title: "Hotel Exterior",
    },
    {
      image: lobbyImg,
      category: "Rooms",
      title: "Luxury Lobby",
    },
    {
      image: gymImg,
      category: "Spa",
      title: "Fitness Center",
    },
  ];

  const filteredImages =
    selectedCategory === "All"
      ? images
      : images.filter(
          (item) => item.category === selectedCategory
        );

  return (
  <section className="gallery-grid-section">

    <div className="gallery-grid">

      {filteredImages.map((item, index) => (
        <div
          className="gallery-card"
          key={index}
        >
          <img
            src={item.image}
            alt={item.title}
          />

          <div className="gallery-title">
            {item.title}
          </div>

        </div>
      ))}

    </div>

  </section>
);
}

export default GalleryGrid;
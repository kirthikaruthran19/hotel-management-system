import "./GalleryCategories.css";

function GalleryCategories({ selectedCategory, onCategoryChange }) {
  const categories = [
    "All",
    "Rooms",
    "Dining",
    "Pool",
    "Spa",
    "Events",
  ];

  return (
    <section className="gallery-categories-section">
      <div className="gallery-tabs">

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={selectedCategory === category ? "active" : ""}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}

      </div>
    </section>
  );
}

export default GalleryCategories;
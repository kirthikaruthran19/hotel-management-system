import { useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import GalleryHero from "./components/GalleryHero/GalleryHero";
import GalleryCategories from "./components/GalleryCategories/GalleryCategories";
import GalleryGrid from "./components/GalleryGrid/GalleryGrid";
import VirtualTour from "./components/VirtualTour/VirtualTour";

function Gallery() {

  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <>
      <Navbar />

      <GalleryHero />

      <GalleryCategories
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <GalleryGrid
        selectedCategory={selectedCategory}
      />

      <VirtualTour />

      <Footer />
    </>
  );
}

export default Gallery;
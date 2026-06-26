import singleRoom from "../assets/images/rooms/room-cards/single-room.jpg";
import doubleRoom from "../assets/images/rooms/room-cards/double-room.jpg";
import deluxeRoom from "../assets/images/rooms/room-cards/deluxe-room.jpg";
import suiteRoom from "../assets/images/rooms/room-cards/suite-room.jpg";
import premiumDeluxe from "../assets/images/rooms/room-cards/premium-deluxe.jpg";
import executiveSuite from "../assets/images/rooms/room-cards/executive-suite.jpg";

export const roomsData = [
  {
    id: 1,
    category: "Single",
    name: "Single Room",
    price: 3200,
    image: singleRoom,
    guests: 1,
    beds: 1,
    size: "250 Sq Ft",
    rating: 4.6,
    amenities: [
      "AC",
      "WiFi",
      "TV",
      "Breakfast"
    ],
    description:
      "Comfortable room designed for solo travelers with modern amenities and elegant interiors."
  },

  {
    id: 2,
    category: "Double",
    name: "Double Room",
    price: 5500,
    image: doubleRoom,
    guests: 2,
    beds: 1,
    size: "350 Sq Ft",
    rating: 4.8,
    amenities: [
      "AC",
      "WiFi",
      "TV",
      "Breakfast"
    ],
    description:
      "Spacious room ideal for couples offering luxury bedding and city views."
  },

  {
    id: 3,
    category: "Deluxe",
    name: "Deluxe Room",
    price: 4500,
    image: deluxeRoom,
    guests: 2,
    beds: 1,
    size: "400 Sq Ft",
    rating: 4.9,
    amenities: [
      "AC",
      "WiFi",
      "TV",
      "Breakfast",
      "Mini Bar"
    ],
    description:
      "Premium deluxe room featuring sophisticated décor and enhanced comfort."
  },

  {
    id: 4,
    category: "Suite",
    name: "Suite Room",
    price: 12000,
    image: suiteRoom,
    guests: 4,
    beds: 2,
    size: "750 Sq Ft",
    rating: 5.0,
    amenities: [
      "AC",
      "WiFi",
      "TV",
      "Breakfast",
      "Mini Bar",
      "Room Service"
    ],
    description:
      "Luxury suite with separate living area, elegant furnishings and premium services."
  },

  {
    id: 5,
    category: "Premium Deluxe",
    name: "Premium Deluxe",
    price: 6500,
    image: premiumDeluxe,
    guests: 3,
    beds: 2,
    size: "500 Sq Ft",
    rating: 4.9,
    amenities: [
      "AC",
      "WiFi",
      "TV",
      "Breakfast",
      "Mini Bar"
    ],
    description:
      "An upgraded deluxe experience with extra space, luxury décor and premium amenities."
  },

  {
    id: 6,
    category: "Executive Suite",
    name: "Executive Suite",
    price: 15000,
    image: executiveSuite,
    guests: 5,
    beds: 2,
    size: "900 Sq Ft",
    rating: 5.0,
    amenities: [
      "AC",
      "WiFi",
      "TV",
      "Breakfast",
      "Mini Bar",
      "Room Service"
    ],
    description:
      "Exclusive executive suite with luxury living space, work area and panoramic city views."
  }
];
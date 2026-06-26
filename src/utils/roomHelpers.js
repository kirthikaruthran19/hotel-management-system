// =========================
// SEARCH ROOMS
// =========================

export const searchRooms = (rooms, searchTerm) => {
  if (!searchTerm) return rooms;

  return rooms.filter((room) =>
    room.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

// =========================
// FILTER BY ROOM TYPE
// =========================

export const filterByCategory = (rooms, category) => {
  if (!category || category === "All Rooms") {
    return rooms;
  }

  return rooms.filter(
    (room) => room.category === category
  );
};

// =========================
// FILTER BY PRICE
// =========================

export const filterByPrice = (rooms, maxPrice) => {
  return rooms.filter(
    (room) => room.price <= maxPrice
  );
};

// =========================
// FILTER BY AMENITIES
// =========================

export const filterByAmenities = (
  rooms,
  selectedAmenities
) => {

  if (selectedAmenities.length === 0) {
    return rooms;
  }

  return rooms.filter((room) =>
    selectedAmenities.every((amenity) =>
      room.amenities.includes(amenity)
    )
  );
};

// =========================
// SORT ROOMS
// =========================

export const sortRooms = (
  rooms,
  sortOption
) => {

  const sorted = [...rooms];

  switch (sortOption) {

    case "Price Low to High":
      return sorted.sort(
        (a, b) => a.price - b.price
      );

    case "Price High to Low":
      return sorted.sort(
        (a, b) => b.price - a.price
      );

    case "Rating":
      return sorted.sort(
        (a, b) => b.rating - a.rating
      );

    default:
      return sorted;
  }
};

// =========================
// PAGINATION
// =========================

export const paginateRooms = (
  rooms,
  currentPage,
  roomsPerPage
) => {

  const indexOfLastRoom =
    currentPage * roomsPerPage;

  const indexOfFirstRoom =
    indexOfLastRoom - roomsPerPage;

  return rooms.slice(
    indexOfFirstRoom,
    indexOfLastRoom
  );
};

// =========================
// TOTAL PAGES
// =========================

export const getTotalPages = (
  rooms,
  roomsPerPage
) => {

  return Math.ceil(
    rooms.length / roomsPerPage
  );
};

// =========================
// WISHLIST
// =========================

export const getWishlist = () => {

  return JSON.parse(
    localStorage.getItem("wishlist")
  ) || [];
};

export const saveWishlist = (
  wishlist
) => {

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );
};

export const toggleWishlist = (
  roomId
) => {

  const wishlist = getWishlist();

  const exists =
    wishlist.includes(roomId);

  let updatedWishlist;

  if (exists) {

    updatedWishlist =
      wishlist.filter(
        (id) => id !== roomId
      );

  } else {

    updatedWishlist = [
      ...wishlist,
      roomId
    ];
  }

  saveWishlist(updatedWishlist);

  return updatedWishlist;
};

// =========================
// FORMAT PRICE
// =========================

export const formatPrice = (
  price
) => {

  return `₹${price.toLocaleString(
    "en-IN"
  )}`;
};

// =========================
// SAVE SELECTED ROOM
// =========================

export const saveSelectedRoom = (
  room
) => {

  localStorage.setItem(
    "selectedRoom",
    JSON.stringify(room)
  );
};

// =========================
// GET SELECTED ROOM
// =========================

export const getSelectedRoom = () => {

  return JSON.parse(
    localStorage.getItem(
      "selectedRoom"
    )
  );
};
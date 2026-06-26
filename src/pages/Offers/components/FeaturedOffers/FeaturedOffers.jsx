import "./FeaturedOffers.css";
import OfferCard from "../OfferCard/OfferCard";

import weekendOffer from "../../../../assets/images/offers/weekend-offer.jpg";
import honeymoonOffer from "../../../../assets/images/offers/honeymoon-offer.jpg";
import familyOffer from "../../../../assets/images/offers/family-offer.jpg";

function FeaturedOffers() {
  const offers = [
    {
      image: weekendOffer,
      discount: "20% OFF",
      title: "Weekend Escape",
      features: [
        "20% OFF On Rooms",
        "Complimentary Breakfast",
        "Spa Access",
      ],
    },
    {
      image: honeymoonOffer,
      discount: "25% OFF",
      title: "Honeymoon Package",
      features: [
        "Romantic Dinner",
        "Couple Spa Session",
        "Luxury Suite Stay",
      ],
    },
    {
      image: familyOffer,
      discount: "15% OFF",
      title: "Family Vacation",
      features: [
        "Kids Stay Free",
        "Complimentary Breakfast",
        "Fun Activities",
      ],
    },
  ];

  return (
    <section className="featured-offers">
      <div className="featured-offers-header">
        <h2>FEATURED OFFERS</h2>
        <p>
          Handpicked offers for an unforgettable stay
        </p>
      </div>

      <div className="featured-offers-grid">
        {offers.map((offer, index) => (
          <OfferCard
            key={index}
            {...offer}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedOffers;
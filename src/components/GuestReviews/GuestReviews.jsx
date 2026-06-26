import "./GuestReviews.css";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Arun Kumar",
    location: "Chennai, India",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Excellent stay! The room was spotless and the staff were very friendly.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Bangalore, India",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Luxury experience at its best! Highly recommended for families.",
  },
  {
    id: 3,
    name: "Rahul Verma",
    location: "Mumbai, India",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    review:
      "Best hotel in Chennai! Great service, food and hospitality.",
  },
];

function GuestReviews() {
  return (
    <section className="gr-section">
      <div className="gr-container">

        <h2 className="gr-title">
          GUEST REVIEWS
        </h2>

        <div className="gr-grid">
          {reviews.map((review) => (
            <div key={review.id} className="gr-card">

              <div className="gr-stars">
                {[...Array(5)].map((_, index) => (
                  <FaStar key={index} />
                ))}
              </div>

              <p className="gr-review">
                "{review.review}"
              </p>

              <div className="gr-user">

                <img
                  src={review.image}
                  alt={review.name}
                  className="gr-avatar"
                />

                <div>
                  <h4>{review.name}</h4>
                  <span>{review.location}</span>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default GuestReviews;
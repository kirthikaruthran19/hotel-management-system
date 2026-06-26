import "./Testimonials.css";
import { FaStar, FaQuoteRight } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    city: "New Delhi",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Amazing hospitality, beautiful rooms and great service. Truly a 5-star experience!",
  },
  {
    id: 2,
    name: "Rahul Verma",
    city: "Bangalore",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "The best hotel I have ever stayed in. Highly recommended for everyone.",
  },
  {
    id: 3,
    name: "Anjali Mehta",
    city: "Mumbai",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Excellent service and friendly staff. Will definitely visit again!",
  },
];

function Testimonials() {
  return (
    <section className="hotel-testimonials-section">
      <div className="hotel-testimonials-header">
        <span className="hotel-testimonials-subtitle">
          GUESTS LOVE US
        </span>

        <h2 className="hotel-testimonials-title">
          Customer Reviews
        </h2>

        <div className="hotel-testimonials-divider"></div>
      </div>

      <div className="hotel-testimonials-grid">
        {reviews.map((review) => (
          <div
            className="hotel-testimonial-card"
            key={review.id}
          >
            <div className="hotel-testimonial-stars">
              {[...Array(5)].map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>

            <FaQuoteRight className="hotel-testimonial-quote" />

            <p className="hotel-testimonial-review">
              {review.review}
            </p>

            <div className="hotel-testimonial-reviewer">
              <img
                src={review.image}
                alt={review.name}
                className="hotel-testimonial-image"
              />

              <div className="hotel-testimonial-info">
                <h4 className="hotel-testimonial-name">
                  {review.name}
                </h4>

                <span className="hotel-testimonial-city">
                  {review.city}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
import "./Testimonials.css";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      name: "Priya Sharma",
      city: "New Delhi, India",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "The facilities are top-notch and the service is impeccable. Every detail was taken care of. Truly a 5-star experience!",
    },
    {
      name: "Rohan Mehta",
      city: "Mumbai, India",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "From the spa to the fine dining, everything was beyond our expectations. We will definitely be back!",
    },
    {
      name: "Ananya Iyer",
      city: "Bengaluru, India",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      review:
        "Excellent amenities, friendly staff, and a perfect location. Highly recommended for business and leisure stays.",
    },
  ];

  return (
    <section className="testimonials-section">

      <div className="testimonial-header">

        <span>GUESTS LOVE US</span>

        <h2>What Our Guests Say</h2>

      </div>

      <div className="testimonial-grid">

        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>

            <FaQuoteLeft className="quote-icon" />

            <p className="review-text">
              {review.review}
            </p>

            <div className="reviewer">

              <img
                src={review.image}
                alt={review.name}
              />

              <div>
                <h4>{review.name}</h4>
                <span>{review.city}</span>

                <div className="stars">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="testimonial-dots">
        <span className="active"></span>
        <span></span>
        <span></span>
      </div>

    </section>
  );
}

export default Testimonials;
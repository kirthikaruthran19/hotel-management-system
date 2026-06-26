import "./WhyBookDirect.css";
import BenefitCard from "../BenefitCard/BenefitCard";
import benefitsData from "../../data/benefitsData";
function WhyBookDirect() {
  return (
    <section className="why-book-direct">
      <div className="why-book-header">
        <h2>WHY BOOK DIRECT?</h2>

        <p>
          Exclusive benefits when you book with us
        </p>
      </div>

      <div className="why-book-grid">
        {benefitsData.map((item) => (
          <BenefitCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}

export default WhyBookDirect;
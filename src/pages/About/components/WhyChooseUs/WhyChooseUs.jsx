import "./WhyChooseUs.css";
import {
    FaCrown,
    FaTrophy,
    FaUsers,
    FaCouch,
} from "react-icons/fa";
import ValueCard from "../ValueCard/ValueCard";

function WhyChooseUs() {
    return (
        <section className="values-section">

            <h2 className="values-heading">
                WHY CHOOSE US
            </h2>

            <div className="values-grid">

                <ValueCard
                    icon={<FaCrown />}
                    title="Luxury"
                    description="Premium comfort and world-class facilities."
                />

                <ValueCard
                    icon={<FaTrophy />}
                    title="Excellence"
                    description="Exceptional service in every detail."
                />

                <ValueCard
                    icon={<FaUsers />}
                    title="Hospitality"
                    description="Warm and personalized guest experiences."
                />

                <ValueCard
                    icon={<FaCouch />}
                    title="Comfort"
                    description="Relaxing spaces designed for your stay."
                />

            </div>
        </section>
    );
}

export default WhyChooseUs;
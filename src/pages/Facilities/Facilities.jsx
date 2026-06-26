import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import FacilitiesHero from "./components/FacilitiesHero/FacilitiesHero";
import FacilitiesGrid from "./components/FacilitiesGrid/FacilitiesGrid";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Testimonials from "./components/Testimonials/Testimonials";


function Facilities() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <FacilitiesHero />

            {/* Facilities Cards */}
            <FacilitiesGrid />
            <WhyChooseUs />
            <Testimonials />

            <Footer />
        </>
    );
}

export default Facilities;
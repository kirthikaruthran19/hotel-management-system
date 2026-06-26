import "./Offers.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import OffersHero from "./components/OffersHero/OffersHero";
import FeaturedOffers from "./components/FeaturedOffers/FeaturedOffers";
import SeasonalOffer from "./components/SeasonalOffer/SeasonalOffer";
import WhyBookDirect from "./components/WhyBookDirect/WhyBookDirect";
import MembershipBenefits from "./components/MembershipBenefits/MembershipBenefits";
import OffersCTA from "./components/OffersCTA/OffersCTA";


function Offers() {
    return (
        <>
            <Navbar />

            <div className="offers-page">
                <OffersHero />
                <FeaturedOffers />
                <SeasonalOffer />
                <WhyBookDirect />
                <MembershipBenefits />
                <OffersCTA />
            </div>

            <Footer />
        </>
    );
}

export default Offers;
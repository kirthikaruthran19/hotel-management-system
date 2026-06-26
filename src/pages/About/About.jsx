import "./About.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import AboutHero from "./components/AboutHero/AboutHero";
import OurStory from "./components/OurStory/OurStory";
import HotelStats from "./components/HotelStats/HotelStats";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import LeadershipTeam from "./components/LeadershipTeam/LeadershipTeam";
import AboutCTA from "./components/AboutCTA/AboutCTA";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">
        <AboutHero />
        <OurStory />
        <HotelStats />
        <WhyChooseUs />
        <LeadershipTeam />
        <AboutCTA />
      </main>

      <Footer />
    </>
  );
}

export default About;
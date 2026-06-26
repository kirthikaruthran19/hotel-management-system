import "./RoomsHero.css";


import roomsBanner from "../../assets/images/rooms/rooms-banner.jpg";
import { FaBed } from "react-icons/fa";

function Rooms() {
    return (
        <>
            

            <section
                className="rooms-hero"
                style={{
                    backgroundImage: `url(${roomsBanner})`,
                }}
            >
                <div className="rooms-overlay">

                    <div className="rooms-content">

                        <p className="hero-tagline">
                            Discover Your Perfect Stay
                        </p>

                        <h1 className="hero-title">
                            <FaBed className="bed-icon" />
                            Our Rooms & Suites
                        </h1>

                        <div className="hero-divider">
                            <span></span>
                        </div>

                        <p className="hero-description">
                            Experience unmatched comfort and elegance in our
                            beautifully designed rooms and suites.
                        </p>

                    </div>

                    <div className="guarantee-badge">
                        <span>👑</span>
                        <p>Best Price</p>
                        <h4>Guarantee</h4>
                    </div>

                </div>
            </section>

            
        </>
    );
}

export default Rooms;
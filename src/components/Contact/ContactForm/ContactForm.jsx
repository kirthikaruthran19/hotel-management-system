import "./ContactForm.css";
import contactImage from "../../../assets/images/contact/contact-form.jpg";
import { useState } from "react";
function ContactForm() {
    const [result, setResult] = useState("");
    const onSubmit = async (event) => {
        event.preventDefault();

        setResult("Sending...");

        const formData = new FormData(event.target);

        formData.append(
            "access_key",
            "c305a04d-5dc9-411a-a35d-9f3873d00d21"
        );

        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                body: formData,
            }
        );

        const data = await response.json();
        console.log(data);

        if (data.success) {
            setResult("Message Sent Successfully!");
            event.target.reset();
        } else {
            console.log(data);
            setResult(data.message);
        }
    };
    return (
        <section className="contact-form-section">

            <div className="contact-form-container">

                {/* Left Side */}

                <div className="contact-form-content">

                    <span className="contact-subtitle">
                        GET IN TOUCH
                    </span>

                    <h2>
                        We'd Love To Hear From You
                    </h2>

                    <div className="contact-title-divider"></div>

                    <form
                        className="contact-form"
                        onSubmit={onSubmit}
                    >

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            required
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Your Phone"
                        />

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Your Message"
                            rows="6"
                            required
                        ></textarea>

                        <button type="submit">
                            SEND MESSAGE →
                        </button>
                        <p className="form-result">
                            {result}
                        </p>

                    </form>

                </div>

                {/* Right Side */}

                <div className="contact-image">
                    <img
                        src={contactImage}
                        alt="Grand Palace"
                    />
                </div>

            </div>

        </section>
    );
}

export default ContactForm;
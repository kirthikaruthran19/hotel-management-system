import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import ContactHero from "../../components/Contact/ContactHero/ContactHero";
import ContactInfo from "../../components/Contact/ContactInfo/ContactInfo";
import ContactForm from "../../components/Contact/ContactForm/ContactForm";
import ContactMap from "../../components/Contact/ContactMap/ContactMap";
import ContactFAQ from "../../components/Contact/ContactFAQ/ContactFAQ";
import ContactCTA from "../../components/Contact/ContactCTA/ContactCTA";

function Contact() {
  return (
    <>
      {/* Header */}
      <Navbar />

      {/* Contact Hero */}
      <ContactHero />

      {/* Contact Information Cards */}
      <ContactInfo />

      {/* Contact Form Section */}
      <ContactForm />

      {/* Location Map */}
      <ContactMap />

      {/* FAQ Section */}
      <ContactFAQ />

      {/* CTA Banner */}
      <ContactCTA />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Contact;
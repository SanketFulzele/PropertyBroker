import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, ArrowRight } from "lucide-react";
import WhatsAppIcon from "../components/landing/WhatsAppIcon";
import { getPhoneUrl, getWhatsAppUrl } from "../utils/contact";
import { trackContact, trackLead } from "../utils/analytics";
import "../styles/about.css";

const EMAIL = "propertybrokernagpur@gmail.com";

const WHAT_WE_DO = [
  "Help you buy your dream home, flat or house in Nagpur",
  "Show you residential plots, layouts and agricultural land",
  "Assist with renting and selling your property",
  "Arrange site visits and share clear, honest property details",
  "Guide you from your first enquiry to the final deal",
];

const WHY_US = [
  "Local expertise: we know Nagpur's areas, roads and growth corridors",
  "Clear information on price, location and connectivity, with no confusion",
  "Personal support from a real person at every step",
  "Help with site visits at a time that suits you",
];

const bullet = (item: string) => (
  <li key={item} className="about-li">
    <span className="about-dot" />
    {item}
  </li>
);

export default function About() {
  useEffect(() => {
    const prev = document.title;
    document.title = "About Us | Property Broker Nagpur";
    return () => { document.title = prev; };
  }, []);

  const onCall = () => {
    trackContact({ method: "phone", source: "about" });
    trackLead({ method: "phone", source: "about_call" });
  };
  const onWhatsApp = () => {
    trackContact({ method: "whatsapp", source: "about" });
    trackLead({ method: "whatsapp", source: "about_whatsapp" });
  };

  return (
    <div className="about-page">
      <div className="about-wrap">
        <div className="about-head">
          <div className="about-badge">About Us</div>
          <h1>About Property Broker Nagpur</h1>
          <p className="about-tag">We help you find your dream property in Nagpur.</p>
        </div>

        <div className="about-card">
          <div className="about-section">
            <h2>1. Who We Are</h2>
            <p>
              Property Broker Nagpur is a local real estate service built to make buying, renting and selling property in
              Nagpur simple and stress-free. Whether you are looking for a home for your family, a plot to build on, or land
              as an investment, we help you find the right property and make a confident decision.
            </p>
          </div>

          <div className="about-divider" />

          <div className="about-section">
            <h2>2. What We Do</h2>
            <ul className="about-list">{WHAT_WE_DO.map(bullet)}</ul>
          </div>

          <div className="about-divider" />

          <div className="about-section">
            <h2>3. Why Choose Us</h2>
            <ul className="about-list">{WHY_US.map(bullet)}</ul>
          </div>

          <div className="about-divider" />

          <div className="about-section">
            <h2>4. Our Goal</h2>
            <p>
              Our goal is simple: to help you get your dream property in Nagpur, with honest advice and complete
              support from first enquiry to final deal.
            </p>
            <Link to="/property-list" className="about-link">
              Browse Properties <ArrowRight size={16} />
            </Link>
          </div>

          <div className="about-divider" />

          <div className="about-section about-section--last">
            <h2>5. Get in Touch</h2>
            <p>Have a question or want to visit a property? Reach us the way that is easiest for you.</p>

            <div className="about-contact">
              <a className="about-contact-card" href={getPhoneUrl()} onClick={onCall}>
                <span className="about-contact-icon"><Phone size={22} /></span>
                <strong>Call Now</strong>
                <span>Talk to us directly</span>
              </a>

              <a
                className="about-contact-card about-contact-card--wa"
                href={getWhatsAppUrl("Hello, I would like to know more about your properties in Nagpur.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onWhatsApp}
              >
                <span className="about-contact-icon"><WhatsAppIcon size={24} /></span>
                <strong>WhatsApp Us</strong>
                <span>Chat with us any time</span>
              </a>

              <a className="about-contact-card" href={`mailto:${EMAIL}`}>
                <span className="about-contact-icon"><Mail size={22} /></span>
                <strong>Email Us</strong>
                <span className="about-email">{EMAIL}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

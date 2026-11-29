import { MapPin, Phone, MessageCircle, ArrowRight } from "lucide-react";
import "../styles/featuredLand.css";
import { SectionHeader } from "../baseComponents";
import { PROJECT, CONTACT } from "../data/landingProject";
import { callHref, waHref, trackCall, trackWhatsApp } from "../utils/landingContact";

export const LAND_PAGE_PATH = "/ghogli-land";

export default function FeaturedLand() {
  return (
    <section id="land" className="fl-section">
      <div className="fl-container">
        <SectionHeader
          badge="New Land Listing"
          heading="Agricultural Land for Sale"
          accentText="Land for Sale"
          headingSize="clamp(30px, 4vw, 48px)"
          align="left"
          subtitle=""
          headingStyle={{ margin: 0, lineHeight: 1.2 }}
          badgeStyle={{ marginBottom: 14 }}
        />

        <article className="fl-card">
          <a className="fl-media" href={LAND_PAGE_PATH} target="_blank" rel="noopener noreferrer" aria-label="View Ghogli land details">
            <img src={PROJECT.hero} alt="3.5 acre agricultural land at Ghogli, Kalmeshwar" loading="lazy" width={1280} height={720} />
            <span className="fl-tag">New</span>
            <span className="fl-price">{PROJECT.price}</span>
          </a>

          <div className="fl-body">
            <p className="fl-loc"><MapPin size={16} /> {PROJECT.location}</p>
            <h3>3.5 Acres Agricultural Land, Just 1 km from Katol Highway</h3>
            <p className="fl-text">Excellent location, good connectivity and ideal for investment, with Pandhan road touch access.</p>

            <ul className="fl-facts">
              <li><strong>3.5 Acres</strong><span>Area</span></li>
              <li><strong>1 km</strong><span>Katol Highway</span></li>
              <li><strong>5 km</strong><span>Kalmeshwar</span></li>
              <li><strong>27 km</strong><span>Nagpur</span></li>
            </ul>

            <div className="fl-actions">
              <a className="fl-btn fl-btn--primary" href={LAND_PAGE_PATH} target="_blank" rel="noopener noreferrer">
                View Details <ArrowRight size={18} />
              </a>
              <a className="fl-btn fl-btn--outline" href={callHref} onClick={trackCall} aria-label={`Call ${CONTACT.display}`}>
                <Phone size={18} /> Call
              </a>
              <a className="fl-btn fl-btn--wa" href={waHref()} target="_blank" rel="noopener noreferrer" onClick={trackWhatsApp} aria-label="WhatsApp about Ghogli land">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

import { MapPin, Phone, ArrowRight, Trees } from "lucide-react";
import WhatsAppIcon from "./landing/WhatsAppIcon";
import "../styles/featuredLand.css";
import { SectionHeader } from "../baseComponents";
import { CONTACT } from "../data/landingShared";
import { GHOGLI } from "../data/ghogliLand";
import { KANAL } from "../data/kanalgaonLayout";
import { callHref, waHref, trackCall, trackWhatsApp } from "../utils/landingContact";

interface Listing {
  page: string;
  path: string;
  tag: string;
  location: string;
  title: string;
  text: string;
  facts: { value: string; label: string }[];
  waMessage: string;
  image?: { src: string; alt: string; badge: string };
  panel?: { big: string; small: string; badge: string };
}

const LISTINGS: Listing[] = [
  {
    page: GHOGLI.page,
    path: GHOGLI.path,
    tag: "Land for Sale",
    location: GHOGLI.location,
    title: "3.5 Acres Agricultural Land, Just 1 km from Katol Highway",
    text: "Excellent location, good connectivity and ideal for investment, with Pandhan touch road access.",
    facts: [
      { value: "3.5 Acres", label: "Area" },
      { value: "1 km", label: "Katol Highway" },
      { value: "5 km", label: "Kalmeshwar" },
      { value: "27 km", label: "Nagpur" },
    ],
    waMessage: GHOGLI.waMessage,
    panel: { big: "3.5 Acres", small: "Agricultural Land", badge: GHOGLI.price },
  },
  {
    page: KANAL.page,
    path: KANAL.path,
    tag: "New Layout",
    location: KANAL.location,
    title: "New NMRDA Sanctioned Layout, 80 ft Road Touch",
    text: "Full development, 18-month EMI facility and bank finance available.",
    facts: [
      { value: "NMRDA", label: "Sanctioned" },
      { value: "80 ft", label: "Road touch" },
      { value: "500 m", label: "Outer Ring Rd" },
      { value: "18 Mo", label: "EMI facility" },
    ],
    waMessage: KANAL.waMessage,
    image: { src: KANAL.hero, alt: "Plots marked with flags at the new Mauza Kanalgaon layout", badge: "18-Month EMI" },
  },
];

export default function FeaturedLand() {
  return (
    <section id="land" className="fl-section">
      <div className="fl-container">
        <SectionHeader
          badge="New Listings"
          heading="Land & Plots for Sale"
          accentText="Plots for Sale"
          headingSize="clamp(30px, 4vw, 48px)"
          align="left"
          subtitle=""
          headingStyle={{ margin: 0, lineHeight: 1.2 }}
          badgeStyle={{ marginBottom: 14 }}
        />

        <div className="fl-grid">
          {LISTINGS.map((l) => (
            <article key={l.page} className="fl-card">
              <a className="fl-media" href={l.path} target="_blank" rel="noopener noreferrer" aria-label={`View details: ${l.title}`}>
                {l.image ? (
                  <img src={l.image.src} alt={l.image.alt} loading="lazy" width={1280} height={720} />
                ) : (
                  <div className="fl-panel">
                    <Trees size={34} aria-hidden="true" />
                    <strong>{l.panel!.big}</strong>
                    <span>{l.panel!.small}</span>
                  </div>
                )}
                <span className="fl-tag">{l.tag}</span>
                <span className="fl-price">{l.image ? l.image.badge : l.panel!.badge}</span>
              </a>

              <div className="fl-body">
                <p className="fl-loc"><MapPin size={16} /> {l.location}</p>
                <h3>{l.title}</h3>
                <p className="fl-text">{l.text}</p>

                <ul className="fl-facts">
                  {l.facts.map((f) => (
                    <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>
                  ))}
                </ul>

                <div className="fl-actions">
                  <a className="fl-btn fl-btn--primary" href={l.path} target="_blank" rel="noopener noreferrer">
                    View Details <ArrowRight size={18} />
                  </a>
                  <a className="fl-btn fl-btn--outline" href={callHref} onClick={() => trackCall(`home_${l.page}`)} aria-label={`Call ${CONTACT.display}`}>
                    <Phone size={18} /> Call
                  </a>
                  <a className="fl-btn fl-btn--wa" href={waHref(l.waMessage)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp(`home_${l.page}`)} aria-label={`WhatsApp about ${l.location}`}>
                    <WhatsAppIcon size={18} /> WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

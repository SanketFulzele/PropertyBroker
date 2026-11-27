import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import "../styles/landing.css";
import LeadForm from "../components/LeadForm";
import LandingIcon from "../components/LandingIcon";
import { Logo } from "../baseComponents";
import { openWhatsApp, makePhoneCall } from "../utils/contact";
import { PROJECT, TRUST, BENEFITS, NEARBY, GALLERY } from "../data/landingProject";

const scrollToForm = () =>
  document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth", block: "center" });

const waMessage = `Hello, I am interested in plots at ${PROJECT.name}, ${PROJECT.location}. Please share price and details.`;
const getDetails = () => () => openWhatsApp({ message: waMessage, source: "landing" });

export default function BesaPlotsLanding() {
  useEffect(() => {
    const prev = document.title;
    document.title = `${PROJECT.name} – Residential Plots on Besa Road, Nagpur`;
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="lp">
      <header className="lp-header">
        <Logo size="sm" />
        <button className="lp-btn lp-btn--ghost-dark lp-btn--sm" onClick={() => makePhoneCall({ source: "landing" })}>
          <Phone size={16} /> Call Now
        </button>
      </header>

      <section className="lp-hero">
        <img className="lp-hero-img" src={PROJECT.hero} alt="" fetchPriority="high" width={1200} height={800} />
        <div className="lp-hero-overlay" />
        <div className="lp-wrap lp-hero-grid">
          <div className="lp-hero-copy">
            <span className="lp-badge">{PROJECT.name} · Residential Plots</span>
            <h1>{PROJECT.tagline}</h1>
            <p>{PROJECT.sub}</p>
            <ul className="lp-hero-facts">
              <li><strong>{PROJECT.priceFrom}</strong><span>Starting price</span></li>
              <li><strong>{PROJECT.plotSizes}</strong><span>Plot sizes</span></li>
              <li><strong>10 km</strong><span>From airport</span></li>
            </ul>
            <div className="lp-cta-row">
              <button className="lp-btn lp-btn--primary" onClick={scrollToForm}>Enquire Now <ArrowRight size={18} /></button>
              <button className="lp-btn lp-btn--ghost" onClick={getDetails()}>
                <MessageCircle size={18} /> Get Details
              </button>
            </div>
          </div>
          <LeadForm id="enquire" source="hero" />
        </div>
      </section>

      <section className="lp-trust" aria-label="Trust badges">
        <ul className="lp-wrap">
          {TRUST.map((t) => (
            <li key={t.label}><LandingIcon name={t.icon} size={20} /> {t.label}</li>
          ))}
        </ul>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <h2>Why Choose {PROJECT.name}</h2>
          <p className="lp-lead">Everything you need to build your dream home, with none of the hassle.</p>
          <div className="lp-benefits">
            {BENEFITS.map((b) => (
              <article key={b.title} className="lp-card">
                <span className="lp-icon"><LandingIcon name={b.icon} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section lp-location-sec">
        <div className="lp-wrap">
          <h2>Location &amp; Connectivity</h2>
          <p className="lp-lead">{PROJECT.location} — close to schools, hospitals and the airport.</p>
          <div className="lp-location">
            <div className="lp-nearby">
              {NEARBY.map((n) => (
                <div key={n.label} className="lp-stat">
                  <span className="lp-icon"><LandingIcon name={n.icon} /></span>
                  <strong>{n.distance}</strong>
                  <span>{n.label}</span>
                </div>
              ))}
            </div>
            <iframe
              className="lp-map"
              title={`Map of ${PROJECT.location}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(PROJECT.mapQuery)}&output=embed`}
            />
          </div>
        </div>
      </section>

      <section className="lp-section lp-gallery-sec">
        <div className="lp-wrap">
          <span className="lp-eyebrow">Take a look</span>
          <h2>Project Gallery</h2>
          <p className="lp-lead">A glimpse of the land, the surroundings and the neighbourhood.</p>
          <div className="lp-gallery">
            {GALLERY.map((g, i) => (
              <figure key={g.src} className={i === 0 ? "is-large" : undefined}>
                <img src={g.src} alt={g.alt} loading="lazy" width={700} height={500} />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="lp-note"><span className="lp-swipe">Swipe to see more →</span> Images are for representation only.</p>
        </div>
      </section>

      <section className="lp-final">
        <div className="lp-wrap">
          <h2>Limited Plots Available</h2>
          <p>Book a free site visit and secure your plot at launch pricing.</p>
          <div className="lp-cta-row lp-cta-row--center">
            <button className="lp-btn lp-btn--white" onClick={scrollToForm}>Enquire Now</button>
            <button className="lp-btn lp-btn--ghost" onClick={getDetails()}>Get Details</button>
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-wrap">
          <Logo size="sm" style={{ justifyContent: "center" }} />
          <p>{PROJECT.rera}. Details, prices and availability are indicative and subject to change.</p>
          <p><Link to="/privacy-policy">Privacy Policy</Link> · © {new Date().getFullYear()} PropertyBroker Nagpur</p>
        </div>
      </footer>

      <nav className="lp-sticky" aria-label="Quick actions">
        <button onClick={() => makePhoneCall({ source: "landing" })}><Phone size={18} /> Call</button>
        <button onClick={getDetails()}><MessageCircle size={18} /> WhatsApp</button>
        <button className="is-primary" onClick={scrollToForm}>Enquire Now</button>
      </nav>
    </div>
  );
}

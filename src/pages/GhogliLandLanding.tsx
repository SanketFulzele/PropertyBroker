import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Expand, Images } from "lucide-react";
import "../styles/landing.css";
import LeadForm from "../components/LeadForm";
import LandingIcon from "../components/LandingIcon";
import PhotoLightbox from "../components/PhotoLightbox";
import { Logo } from "../baseComponents";
import { callHref, waHref, trackCall, trackWhatsApp } from "../utils/landingContact";
import {
  CONTACT, PROJECT, TRUST, BENEFITS, DISTANCES, GALLERY, PHOTOS, KANALGAON, WA_MESSAGE_KANALGAON,
} from "../data/landingProject";

function CallBtn({ className = "", label = "Call Now" }: { className?: string; label?: string }) {
  return (
    <a href={callHref} onClick={trackCall} className={`lp-btn lp-btn--primary ${className}`}>
      <Phone size={18} /> {label}
    </a>
  );
}

function WaBtn({ className = "", label = "WhatsApp Us", message }: { className?: string; label?: string; message?: string }) {
  return (
    <a href={waHref(message)} target="_blank" rel="noopener noreferrer" onClick={trackWhatsApp} className={`lp-btn lp-btn--wa ${className}`}>
      <MessageCircle size={18} /> {label}
    </a>
  );
}

export default function GhogliLandLanding() {
  const [viewer, setViewer] = useState<number | null>(null);
  useEffect(() => {
    const prev = document.title;
    document.title = "3.5 Acres Land at Ghogli, Kalmeshwar – ₹48 Lakhs/Acre | Property Broker Nagpur";
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="lp">
      <header className="lp-header">
        <Link to="/" className="lp-home-link" aria-label="Property Broker Nagpur - Home">
          <Logo size="sm" />
        </Link>
        <div className="lp-header-actions">
          <a href={waHref()} target="_blank" rel="noopener noreferrer" onClick={trackWhatsApp} className="lp-icon-btn lp-icon-btn--wa" aria-label="WhatsApp us">
            <MessageCircle size={20} />
          </a>
          <a href={callHref} onClick={trackCall} className="lp-btn lp-btn--primary lp-btn--sm">
            <Phone size={16} /> <span className="lp-hide-xs">{CONTACT.display}</span><span className="lp-show-xs">Call</span>
          </a>
        </div>
      </header>

      <section className="lp-hero">
        <img className="lp-hero-img" src={PROJECT.hero} alt="" fetchPriority="high" width={1280} height={720} />
        <div className="lp-hero-overlay" />
        <div className="lp-wrap lp-hero-grid">
          <div className="lp-hero-copy">
            <span className="lp-badge"><MapPin size={14} /> {PROJECT.location}</span>
            <h1>{PROJECT.headline}</h1>
            <p>{PROJECT.sub}</p>
            <div className="lp-price">
              <span>Price</span>
              <strong>{PROJECT.price}</strong>
            </div>
            <ul className="lp-hero-facts">
              <li><strong>{PROJECT.area}</strong><span>Total area</span></li>
              <li><strong>1 km</strong><span>Katol Highway</span></li>
              <li><strong>27 km</strong><span>From Nagpur</span></li>
            </ul>
          </div>

          <div className="lp-contact-card" id="enquire">
            <h3>Talk to Us Today</h3>
            <p className="lp-form-sub">Free site visit · Quick response</p>
            <CallBtn className="lp-btn--full lp-btn--lg" label={`Call ${CONTACT.display}`} />
            <WaBtn className="lp-btn--full lp-btn--lg" label="Chat on WhatsApp" />
            <div className="lp-or"><span>or get a call back</span></div>
            <LeadForm source="hero" compact />
          </div>
        </div>
      </section>

      <section className="lp-trust" aria-label="Key points">
        <ul className="lp-wrap">
          {TRUST.map((t) => (
            <li key={t.label}><LandingIcon name={t.icon} size={20} /> {t.label}</li>
          ))}
        </ul>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <h2>Why Buy Land at Ghogli</h2>
          <p className="lp-lead">Great location, easy access and a price that makes sense for investors.</p>
          <div className="lp-benefits lp-benefits--4">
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
          <p className="lp-lead">{PROJECT.location}: close to the highway, close to Nagpur.</p>
          <div className="lp-location">
            <div className="lp-nearby">
              {DISTANCES.map((n) => (
                <div key={n.label} className="lp-stat">
                  <span className="lp-icon"><LandingIcon name={n.icon} /></span>
                  <strong>{n.distance}</strong>
                  <span>{n.label}</span>
                </div>
              ))}
            </div>
            <div className="lp-map-wrap">
              <iframe
                className="lp-map"
                title={`Map of ${PROJECT.location}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(PROJECT.mapQuery)}&output=embed`}
              />
              <a className="lp-btn lp-btn--white lp-btn--full" href={PROJECT.mapsLink} target="_blank" rel="noopener noreferrer">
                <MapPin size={18} /> Open Exact Location in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-section lp-gallery-sec">
        <div className="lp-wrap">
          <span className="lp-eyebrow">Take a look</span>
          <h2>Site Photos</h2>
          <p className="lp-lead">Real photos of the land at Ghogli.</p>
          <div className="lp-gallery">
            {GALLERY.map((g, i) => {
              const p = PHOTOS[g.photo];
              return (
                <figure key={g.src} className={i === 0 ? "is-large" : undefined}>
                  <img src={g.src} alt={p.alt} loading="lazy" width={900} height={506} />
                  <figcaption>{p.caption}</figcaption>
                  <button type="button" className="lp-zoom" onClick={() => setViewer(g.photo)} aria-label={`View photo: ${p.caption}`}>
                    <span className="lp-zoom-icon"><Expand size={16} /></span>
                  </button>
                </figure>
              );
            })}
          </div>
          <div className="lp-gallery-more">
            <button type="button" className="lp-btn lp-btn--white" onClick={() => setViewer(0)}>
              <Images size={18} /> View All {PHOTOS.length} Photos
            </button>
          </div>
          <p className="lp-note"><span className="lp-swipe">Swipe to see more →</span></p>
        </div>
      </section>

      <section className="lp-section lp-kanal">
        <div className="lp-wrap">
          <div className="lp-kanal-card">
            <span className="lp-tag">Also Available</span>
            <h2>{KANALGAON.title}</h2>
            <ul className="lp-chips">
              {KANALGAON.badges.map((b) => (
                <li key={b.label}><LandingIcon name={b.icon} size={16} /> {b.label}</li>
              ))}
            </ul>
            <ul className="lp-near">
              {KANALGAON.near.map((n) => (
                <li key={n.label}><strong>{n.distance}</strong><span>{n.label}</span></li>
              ))}
            </ul>
            <div className="lp-cta-row">
              <WaBtn className="lp-btn--full-xs" label="Get Layout Details" message={WA_MESSAGE_KANALGAON} />
              <CallBtn className="lp-btn--full-xs" label="Call Now" />
            </div>
          </div>
        </div>
      </section>

      <section className="lp-final">
        <div className="lp-wrap">
          <h2>Book Your Site Visit Today</h2>
          <p>Call or WhatsApp us for details, location and a free site visit.</p>
          <div className="lp-cta-row lp-cta-row--center">
            <a href={callHref} onClick={trackCall} className="lp-btn lp-btn--white"><Phone size={18} /> Call {CONTACT.display}</a>
            <WaBtn label="WhatsApp Us" />
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-wrap">
          <Link to="/" className="lp-home-link" aria-label="Property Broker Nagpur - Home">
            <Logo size="sm" style={{ justifyContent: "center" }} />
          </Link>
          <p>Details, prices and availability are indicative and subject to change.</p>
          <p><Link to="/privacy-policy">Privacy Policy</Link> · © {new Date().getFullYear()} Property Broker Nagpur</p>
        </div>
      </footer>

      {viewer !== null && <PhotoLightbox photos={PHOTOS} startIndex={viewer} onClose={() => setViewer(null)} />}

      <nav className="lp-sticky" aria-label="Quick actions">
        <a href={callHref} onClick={trackCall}><Phone size={18} /> Call Now</a>
        <a href={waHref()} target="_blank" rel="noopener noreferrer" onClick={trackWhatsApp} className="is-wa"><MessageCircle size={18} /> WhatsApp</a>
      </nav>
    </div>
  );
}

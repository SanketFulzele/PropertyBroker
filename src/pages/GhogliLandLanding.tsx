import { useEffect } from "react";
import { MapPin } from "lucide-react";
import "../styles/landing.css";
import LeadForm from "../components/LeadForm";
import LandingIcon from "../components/LandingIcon";
import { LandingHeader, LandingFooter, FinalCta, StickyBar } from "../components/landing/LandingParts";
import { GHOGLI as G, GHOGLI_TRUST, GHOGLI_BENEFITS, GHOGLI_DISTANCES } from "../data/ghogliLand";

export default function GhogliLandLanding() {
  useEffect(() => {
    const prev = document.title;
    document.title = G.title;
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="lp">
      <LandingHeader />

      <section className="lp-hero lp-hero--plain">
        <div className="lp-wrap lp-hero-grid">
          <div className="lp-hero-copy">
            <span className="lp-badge"><MapPin size={14} /> {G.location}</span>
            <h1>{G.headline}</h1>
            <p>{G.sub}</p>
            <div className="lp-price">
              <span>Price</span>
              <strong>{G.price}</strong>
            </div>
            <ul className="lp-hero-facts">
              <li><strong>{G.area}</strong><span>Total area</span></li>
              <li><strong>1 km</strong><span>Katol Highway</span></li>
              <li><strong>27 km</strong><span>From Nagpur</span></li>
            </ul>
          </div>

          <LeadForm id="enquire" source={G.page} projectName={G.leadName} title="Get Land Details & Site Visit" subtitle="Share your details and we will call you back" />
        </div>
      </section>

      <section className="lp-trust" aria-label="Key points">
        <ul className="lp-wrap">
          {GHOGLI_TRUST.map((t) => (
            <li key={t.label}><LandingIcon name={t.icon} size={20} /> {t.label}</li>
          ))}
        </ul>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <h2>Excellent Location | Good Connectivity | Ideal for Investment</h2>
          <p className="lp-lead">Everything you need to know about this land at a glance.</p>
          <div className="lp-benefits lp-benefits--4">
            {GHOGLI_BENEFITS.map((b) => (
              <article key={b.title} className="lp-card">
                <span className="lp-icon"><LandingIcon name={b.icon} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section lp-section--alt">
        <div className="lp-wrap">
          <h2>Location &amp; Connectivity</h2>
          <p className="lp-lead">{G.location}: close to the highway, close to Nagpur.</p>
          <div className="lp-location">
            <div className="lp-nearby">
              {GHOGLI_DISTANCES.map((n) => (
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
                title={`Map of ${G.location}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(G.mapQuery)}&output=embed`}
              />
              <a className="lp-btn lp-btn--primary lp-btn--full" href={G.mapsLink} target="_blank" rel="noopener noreferrer">
                <MapPin size={18} /> Open Exact Location in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        page={G.page}
        waMessage={G.waMessage}
        title="Interested? Book a Site Visit"
        text="Contact us for more details and a site visit to the land."
      />
      <LandingFooter />
      <StickyBar page={G.page} waMessage={G.waMessage} />
    </div>
  );
}

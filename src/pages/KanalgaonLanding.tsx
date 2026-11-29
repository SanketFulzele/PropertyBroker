import { useEffect, useState } from "react";
import { MapPin, Expand, Images } from "lucide-react";
import "../styles/landing.css";
import LeadForm from "../components/LeadForm";
import LandingIcon from "../components/LandingIcon";
import PhotoLightbox from "../components/PhotoLightbox";
import { CallBtn, WaBtn, LandingHeader, LandingFooter, FinalCta, StickyBar } from "../components/landing/LandingParts";
import {
  KANAL as K, KANAL_TRUST, KANAL_BENEFITS, KANAL_FINANCE, KANAL_DISTANCES, PHOTOS, GALLERY,
} from "../data/kanalgaonLayout";
import { CONTACT } from "../data/landingShared";

export default function KanalgaonLanding() {
  const [viewer, setViewer] = useState<number | null>(null);

  useEffect(() => {
    const prev = document.title;
    document.title = K.title;
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="lp">
      <LandingHeader page={K.page} waMessage={K.waMessage} />

      <section className="lp-hero">
        <img className="lp-hero-img" src={K.hero} alt="" fetchPriority="high" width={1280} height={720} />
        <div className="lp-hero-overlay" />
        <div className="lp-wrap lp-hero-grid">
          <div className="lp-hero-copy">
            <span className="lp-badge"><MapPin size={14} /> {K.location}</span>
            <h1>{K.headline}</h1>
            <p>{K.sub}</p>
            <div className="lp-price lp-price--text">
              <span>Easy Payment</span>
              <strong>18-Month EMI · Bank Finance</strong>
            </div>
            <ul className="lp-hero-facts">
              <li><strong>NMRDA</strong><span>Sanctioned</span></li>
              <li><strong>80 ft</strong><span>Road touch</span></li>
              <li><strong>500 m</strong><span>Outer Ring Road</span></li>
            </ul>
          </div>

          <div className="lp-contact-card" id="enquire">
            <h3>Get Plot Details &amp; Price</h3>
            <p className="lp-form-sub">For more information, call us</p>
            <CallBtn page={K.page} className="lp-btn--full lp-btn--lg" label={`Call ${CONTACT.display}`} />
            <WaBtn page={K.page} message={K.waMessage} className="lp-btn--full lp-btn--lg" label="Chat on WhatsApp" />
            <div className="lp-or"><span>or get a call back</span></div>
            <LeadForm source={K.page} projectName={K.leadName} compact />
          </div>
        </div>
      </section>

      <section className="lp-trust" aria-label="Key points">
        <ul className="lp-wrap">
          {KANAL_TRUST.map((t) => (
            <li key={t.label}><LandingIcon name={t.icon} size={20} /> {t.label}</li>
          ))}
        </ul>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <h2>Why Choose This Layout</h2>
          <p className="lp-lead">A sanctioned, fully developed layout on an 80 ft road.</p>
          <div className="lp-benefits">
            {KANAL_BENEFITS.map((b) => (
              <article key={b.title} className="lp-card">
                <span className="lp-icon"><LandingIcon name={b.icon} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
          <div className="lp-finance">
            {KANAL_FINANCE.map((f) => (
              <div key={f.title} className="lp-finance-item">
                <span className="lp-icon"><LandingIcon name={f.icon} /></span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section lp-location-sec">
        <div className="lp-wrap">
          <h2>Location &amp; Connectivity</h2>
          <p className="lp-lead">Close to the Outer Ring Road, Wardha Road and Pipla D-Mart.</p>
          <div className="lp-nearby lp-nearby--3">
            {KANAL_DISTANCES.map((n) => (
              <div key={n.label} className="lp-stat">
                <span className="lp-icon"><LandingIcon name={n.icon} /></span>
                <strong>{n.distance}</strong>
                <span>{n.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section lp-gallery-sec">
        <div className="lp-wrap">
          <span className="lp-eyebrow">Take a look</span>
          <h2>Site Photos</h2>
          <p className="lp-lead">Tap a photo to browse all {PHOTOS.length} photos of the layout.</p>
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

      <FinalCta
        page={K.page}
        waMessage={K.waMessage}
        title="For More Information, Call Us"
        text="Get plot details, price and EMI information for the new Kanalgaon layout."
      />
      <LandingFooter />
      {viewer !== null && <PhotoLightbox photos={PHOTOS} startIndex={viewer} onClose={() => setViewer(null)} />}
      <StickyBar page={K.page} waMessage={K.waMessage} />
    </div>
  );
}

import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { Logo } from "../../baseComponents";
import WhatsAppIcon from "./WhatsAppIcon";
import { callHref, waHref, trackCall, trackWhatsApp } from "../../utils/landingContact";

export function WaBtn({ page, message, className = "", label = "WhatsApp Us" }: { page: string; message: string; className?: string; label?: string }) {
  return (
    <a
      href={waHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp(page)}
      className={`lp-btn lp-btn--wa ${className}`}
    >
      <WhatsAppIcon size={20} /> {label}
    </a>
  );
}

export function HomeLogoLink({ style }: { style?: React.CSSProperties }) {
  return (
    <Link to="/" className="lp-home-link" aria-label="Property Broker Nagpur - Home">
      <Logo size="sm" style={style} />
    </Link>
  );
}

// Header is just the logo (links to the homepage); contact options live in the form, final section and mobile bar.
export function LandingHeader() {
  return (
    <header className="lp-header">
      <HomeLogoLink />
    </header>
  );
}

export function FinalCta({ page, waMessage, title, text }: { page: string; waMessage: string; title: string; text: string }) {
  return (
    <section className="lp-final">
      <div className="lp-wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="lp-cta-row lp-cta-row--center">
          <a href={callHref} onClick={() => trackCall(page)} className="lp-btn lp-btn--white">
            <Phone size={18} /> Call Now
          </a>
          <WaBtn page={page} message={waMessage} label="WhatsApp Us" />
        </div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-wrap">
        <HomeLogoLink style={{ justifyContent: "center" }} />
        <p>Details, prices and availability are indicative and subject to change.</p>
        <p>
          <Link to="/privacy-policy">Privacy Policy</Link> · © {new Date().getFullYear()} Property Broker Nagpur
        </p>
      </div>
    </footer>
  );
}

export function StickyBar({ page, waMessage }: { page: string; waMessage: string }) {
  return (
    <nav className="lp-sticky" aria-label="Quick actions">
      <a href={callHref} onClick={() => trackCall(page)}>
        <Phone size={18} /> Call Now
      </a>
      <a href={waHref(waMessage)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp(page)} className="is-wa">
        <WhatsAppIcon size={20} /> WhatsApp
      </a>
    </nav>
  );
}

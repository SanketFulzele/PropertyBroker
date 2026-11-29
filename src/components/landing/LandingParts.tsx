import { Link } from "react-router-dom";
import { Phone, MessageCircle } from "lucide-react";
import { Logo } from "../../baseComponents";
import { CONTACT } from "../../data/landingShared";
import { callHref, waHref, trackCall, trackWhatsApp } from "../../utils/landingContact";

export function CallBtn({ page, className = "", label = "Call Now" }: { page: string; className?: string; label?: string }) {
  return (
    <a href={callHref} onClick={() => trackCall(page)} className={`lp-btn lp-btn--primary ${className}`}>
      <Phone size={18} /> {label}
    </a>
  );
}

export function WaBtn({ page, message, className = "", label = "WhatsApp Us" }: { page: string; message: string; className?: string; label?: string }) {
  return (
    <a
      href={waHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp(page)}
      className={`lp-btn lp-btn--wa ${className}`}
    >
      <MessageCircle size={18} /> {label}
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

export function LandingHeader({ page, waMessage }: { page: string; waMessage: string }) {
  return (
    <header className="lp-header">
      <HomeLogoLink />
      <div className="lp-header-actions">
        <a
          href={waHref(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsApp(page)}
          className="lp-icon-btn lp-icon-btn--wa"
          aria-label="WhatsApp us"
        >
          <MessageCircle size={20} />
        </a>
        <a href={callHref} onClick={() => trackCall(page)} className="lp-btn lp-btn--primary lp-btn--sm">
          <Phone size={16} /> <span className="lp-hide-xs">{CONTACT.display}</span>
          <span className="lp-show-xs">Call</span>
        </a>
      </div>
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
            <Phone size={18} /> Call {CONTACT.display}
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
        <MessageCircle size={18} /> WhatsApp
      </a>
    </nav>
  );
}

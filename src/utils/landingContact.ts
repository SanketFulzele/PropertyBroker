import { trackContact, trackLead } from "./analytics";
import { CONTACT } from "../data/landingShared";

export const callHref = CONTACT.tel;

export const waHref = (message: string) =>
  `https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(message)}`;

// `page` identifies which landing page the click came from (e.g. "ghogli", "kanalgaon").
export const trackCall = (page: string) => {
  trackContact({ method: "phone", source: "landing" });
  trackLead({ method: "phone", source: `landing_${page}_call` });
};

export const trackWhatsApp = (page: string) => {
  trackContact({ method: "whatsapp", source: "landing" });
  trackLead({ method: "whatsapp", source: `landing_${page}_whatsapp` });
};

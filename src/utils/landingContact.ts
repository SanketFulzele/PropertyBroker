import { trackContact, trackLead } from "./analytics";
import { CONTACT, WA_MESSAGE } from "../data/landingProject";

export const callHref = CONTACT.tel;

export const waHref = (message: string = WA_MESSAGE) =>
  `https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(message)}`;

export const trackCall = () => {
  trackContact({ method: "phone", source: "landing" });
  trackLead({ method: "phone", source: "landing_call" });
};

export const trackWhatsApp = () => {
  trackContact({ method: "whatsapp", source: "landing" });
  trackLead({ method: "whatsapp", source: "landing_whatsapp" });
};

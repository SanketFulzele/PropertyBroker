// Contact details shared by every ad landing page (same number as the rest of the site).
import { PHONE_NUMBER, PHONE_DISPLAY } from "../utils/contact";

export const CONTACT = {
  phone: PHONE_NUMBER, // wa.me format
  display: `${PHONE_DISPLAY.slice(0, 5)} ${PHONE_DISPLAY.slice(5)}`,
  tel: `tel:+91${PHONE_DISPLAY}`,
};

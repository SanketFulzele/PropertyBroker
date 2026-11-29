// Content for the Ghogli land ad landing page (/ghogli-land).
import { PHONE_NUMBER, PHONE_DISPLAY } from "../utils/contact";

export const CONTACT = {
  phone: PHONE_NUMBER, // wa.me format, shared with the rest of the site
  display: `${PHONE_DISPLAY.slice(0, 5)} ${PHONE_DISPLAY.slice(5)}`,
  tel: `tel:+91${PHONE_DISPLAY}`,
};

export const PROJECT = {
  name: "Ghogli Agricultural Land",
  headline: "3.5 Acres Agricultural Land at Ghogli, Kalmeshwar",
  sub: "Just 1 km from Katol Highway and 27 km from Nagpur. Excellent location, good connectivity and ideal for investment.",
  location: "Ghogli, Kalmeshwar, Nagpur",
  area: "3.5 Acres",
  price: "₹48 Lakhs / Acre",
  mapsLink: "https://maps.app.goo.gl/GfCESPuwYBot2upT6",
  mapQuery: "Ghogli, Kalmeshwar, Nagpur, Maharashtra",
  hero: "/ghogli/hero.jpg",
};

export const WA_MESSAGE =
  "Hello, I am interested in the 3.5 acre agricultural land at Ghogli, Kalmeshwar (₹48 Lakhs/Acre). Please share details and arrange a site visit.";

export const WA_MESSAGE_KANALGAON =
  "Hello, I am interested in the new NMRDA sanctioned layout at Mauza Kanalgaon. Please share plot details, EMI and finance options.";

export const TRUST = [
  { icon: "route", label: "Pandhan Road Touch" },
  { icon: "navigation", label: "1 km from Katol Highway" },
  { icon: "map", label: "27 km from Nagpur" },
  { icon: "calendar", label: "Site Visit Available" },
];

export const BENEFITS = [
  { icon: "map", title: "Excellent Location", text: "Ghogli, Kalmeshwar: 27 km from Nagpur and 5 km from Kalmeshwar." },
  { icon: "route", title: "Good Connectivity", text: "Only 1 km from Katol Highway, with Pandhan road touch access." },
  { icon: "trend", title: "Ideal for Investment", text: "3.5 acres at ₹48 Lakhs per acre, a solid land-bank opportunity." },
  { icon: "calendar", title: "Easy Site Visit", text: "Call or WhatsApp us and we will arrange a visit at your convenience." },
];

export const DISTANCES = [
  { icon: "navigation", label: "Katol Highway", distance: "1 km" },
  { icon: "building", label: "Kalmeshwar", distance: "5 km" },
  { icon: "landmark", label: "Nagpur", distance: "27 km" },
  { icon: "route", label: "Road Access", distance: "Pandhan" },
];

export const GALLERY = [
  { src: "/ghogli/road-touch.jpg", alt: "Plots touching the road with boundary flags", caption: "Road-touch land with boundary flags" },
  { src: "/ghogli/marked-plots.jpg", alt: "Marked plots with flags", caption: "Marked and measured plots" },
  { src: "/ghogli/open-land.jpg", alt: "Levelled open land", caption: "Levelled, open land" },
  { src: "/ghogli/approach-road.jpg", alt: "Approach road to the site", caption: "Approach road" },
  { src: "/ghogli/boundary.jpg", alt: "Boundary markers on the land", caption: "Boundary markers in place" },
];

export const KANALGAON = {
  title: "New Layout Launched: Mauza Kanalgaon",
  badges: [
    { icon: "check", label: "NMRDA Sanctioned" },
    { icon: "road", label: "80 ft Road Touch" },
    { icon: "build", label: "Full Development" },
    { icon: "calendar", label: "18-Month EMI" },
    { icon: "bank", label: "Bank Finance Available" },
  ],
  near: [
    { label: "Pipla D-Mart", distance: "1.5 km" },
    { label: "Outer Ring Road", distance: "500 m" },
    { label: "Wardha Road", distance: "1.5 km" },
  ],
};

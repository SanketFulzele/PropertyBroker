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

// Every unique site photo (10 of the 11 supplied; one file was an exact duplicate).
// Shown in the full-screen viewer, in this order.
const photo = (name: string, alt: string, caption: string) => ({
  src: `/ghogli/full/${name}.jpg`,
  thumb: `/ghogli/t/${name}.jpg`,
  alt,
  caption,
});

export const PHOTOS = [
  photo("road-touch", "Plots touching the road with boundary flags", "Road-touch land with boundary flags"),
  photo("marked-plots", "Marked plots with flags", "Marked and measured plots"),
  photo("hero", "Plots marked with coloured flags", "Plots marked with flags"),
  photo("open-land", "Levelled open land", "Levelled, open land"),
  photo("approach-road", "Approach road to the site", "Approach road"),
  photo("boundary", "Boundary markers on the land", "Boundary markers in place"),
  photo("land-tree", "Open land with boundary lines", "Open land with boundary lines"),
  photo("tree-road", "Road with trees near the site", "Nearby road"),
  photo("plot-markers", "Plot boundary markers on the ground", "Plot boundary markers"),
  photo("road-building", "Road and surroundings near the site", "Road and surroundings"),
];

// Five photos shown in the page grid. `photo` is the index in PHOTOS that the viewer opens on.
export const GALLERY = [
  { src: "/ghogli/road-touch.jpg", photo: 0 },
  { src: "/ghogli/marked-plots.jpg", photo: 1 },
  { src: "/ghogli/open-land.jpg", photo: 3 },
  { src: "/ghogli/approach-road.jpg", photo: 4 },
  { src: "/ghogli/boundary.jpg", photo: 5 },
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

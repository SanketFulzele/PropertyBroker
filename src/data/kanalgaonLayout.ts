// Landing page 2: new layout at Mauza Kanalgaon (/kanalgaon-layout), with the site photos.
export const KANAL = {
  page: "kanalgaon",
  path: "/kanalgaon-layout",
  leadName: "Mauza Kanalgaon Layout",
  badge: "New Layout Launched",
  headline: "New Layout Launched at Mauza Kanalgaon",
  sub: "NMRDA sanctioned, 80 ft road touch layout with full development.",
  location: "Mauza Kanalgaon, Nagpur",
  hero: "/kanalgaon/hero.jpg",
  title: "New NMRDA Sanctioned Layout at Mauza Kanalgaon – 18 Month EMI | Property Broker Nagpur",
  waMessage:
    "Hello, I am interested in the new NMRDA sanctioned layout at Mauza Kanalgaon. Please share plot details, price, EMI and bank finance options.",
};

export const KANAL_TRUST = [
  { icon: "check", label: "NMRDA Sanctioned" },
  { icon: "road", label: "80 ft Road Touch" },
  { icon: "build", label: "Full Development" },
  { icon: "bank", label: "Bank Finance Available" },
];

export const KANAL_BENEFITS = [
  { icon: "check", title: "NMRDA Sanctioned", text: "A sanctioned layout, so you can buy with confidence." },
  { icon: "road", title: "80 ft Road Touch", text: "Wide 80 ft road touch layout with easy access." },
  { icon: "build", title: "Full Development", text: "The layout comes with full development." },
];

export const KANAL_FINANCE = [
  { icon: "calendar", title: "18-Month EMI Facility", text: "Pay in easy instalments over 18 months." },
  { icon: "bank", title: "Bank Finance Available", text: "Bank finance is available for your purchase." },
];

export const KANAL_DISTANCES = [
  { icon: "store", label: "Pipla D-Mart", distance: "1.5 km" },
  { icon: "navigation", label: "Outer Ring Road", distance: "500 m" },
  { icon: "route", label: "Wardha Road", distance: "1.5 km" },
];

// Every unique site photo (10 of the 11 supplied; one file was an exact duplicate).
const photo = (name: string, alt: string, caption: string) => ({
  src: `/kanalgaon/full/${name}.jpg`,
  thumb: `/kanalgaon/t/${name}.jpg`,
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

// Five photos shown in the page grid. `photo` is the index in PHOTOS the viewer opens on.
export const GALLERY = [
  { src: "/kanalgaon/road-touch.jpg", photo: 0 },
  { src: "/kanalgaon/marked-plots.jpg", photo: 1 },
  { src: "/kanalgaon/open-land.jpg", photo: 3 },
  { src: "/kanalgaon/approach-road.jpg", photo: 4 },
  { src: "/kanalgaon/boundary.jpg", photo: 5 },
];

// All dummy content for the Besa ad landing page. Replace before going live.
const img = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?w=${w}&q=70&auto=format&fit=crop`;

export const PROJECT = {
  name: "Besa Greens",
  tagline: "Premium Residential Plots on Besa Road, Nagpur",
  sub: "Ready-to-build, RERA-registered plots in a fast-growing corridor. Book a free site visit today.",
  location: "Besa Road, Nagpur",
  priceFrom: "₹14.9 Lakh",
  plotSizes: "1,000 – 2,400 sq.ft.",
  rera: "RERA No. P50000XXXXX (dummy)",
  hero: img("photo-1507003211169-0a1dd7228f2d", 1200),
  mapQuery: "Besa Road, Nagpur, Maharashtra",
};

export const TRUST = [
  { icon: "shield", label: "RERA Registered" },
  { icon: "file", label: "Clear Title" },
  { icon: "check", label: "NMRDA Approved" },
  { icon: "key", label: "Ready Possession" },
];

export const BENEFITS = [
  { icon: "map", title: "Prime Besa Road Location", text: "Well connected to Nagpur city and the Ring Road corridor." },
  { icon: "trend", title: "High Growth Potential", text: "A fast-developing area with strong appreciation outlook." },
  { icon: "road", title: "Wide Internal Roads", text: "30 ft & 40 ft roads with proper drainage." },
  { icon: "drop", title: "Water & Electricity", text: "Underground utilities and 24x7 water supply ready." },
  { icon: "gate", title: "Gated & Secured", text: "Gated entry with landscaped open spaces." },
  { icon: "bank", title: "Easy Bank Loans", text: "Home-loan friendly plots, approved by major banks." },
];

export const NEARBY = [
  { icon: "school", label: "School", distance: "2 km" },
  { icon: "hospital", label: "Hospital", distance: "5 km" },
  { icon: "plane", label: "Airport", distance: "10 km" },
];

export const GALLERY = [
  { src: img("photo-1500382017468-9049fed747ef", 700), alt: "Open green plotted land", caption: "Open, ready-to-build plots" },
  { src: img("photo-1500530855697-b586d89ba3ee", 700), alt: "Plot layout at sunrise", caption: "Sunrise over the layout" },
  { src: img("photo-1472214103451-9374bd1c798e", 700), alt: "Landscaped surroundings", caption: "Green, landscaped surroundings" },
  { src: img("photo-1464822759023-fed622ff2c3b", 700), alt: "Scenic open views", caption: "Scenic open views" },
  { src: img("photo-1560518883-ce09059eeffa", 700), alt: "Homes being built nearby", caption: "Growing neighbourhood" },
];

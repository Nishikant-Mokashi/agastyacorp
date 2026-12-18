// ─────────────────────────────────────────────────────────────
// All Agastya website content lives here.
// Items marked "PLACEHOLDER" are sample content — replace them
// with real Agastya details (phone, address, stats, parks, photos).
// ─────────────────────────────────────────────────────────────

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const site = {
  name: "Agastya",
  legalName: "Agastya",
  tagline: "Build with Trust",
  domain: "agastyacorp.com",
  url: "https://www.agastyacorp.com",
  emails: {
    director: "director@agastya.com",
    bholessh: "bholessh@agastya.com",
  },
  pillars: "Land • Investment • Growth",
  phone: "+91 95271 31666",
  address:
    "The Imperio Gateway, B Wing, Office No. 224 & 225, Nashik Phata, Kasarwadi, Pune – 411034",
  copyrightYear: 2026,
  description:
    "Agastya is a Pune-based land, investment and industrial development company — offering industrial plots, Grade A warehousing and built-to-suit facilities in the Chakan belt, built with trust.",
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  {
    label: "Our Company",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
    ],
  },
  {
    label: "Our Solutions",
    href: "/services",
    children: [
      { label: "Services", href: "/services" },
      { label: "Logistics Parks", href: "/solutions/logistics-parks" },
      { label: "Industrial Facilities", href: "/solutions/industrial-facilities" },
      { label: "Engineering, Procurement & Construction (EPC)", href: "/solutions/epc" },
      { label: "Value Added Services", href: "/solutions/value-added-services" },
    ],
  },
  { label: "Our Parks", href: "/parks" },
  { label: "Our Impact", href: "/impact" },
  {
    label: "Contact Us",
    href: "/contact",
    children: [
      { label: "Get in Touch", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export const heroSlides = [
  {
    title: "Grade A Warehousing, Built with Trust",
    subtitle: "Future-ready industrial and logistics spaces in Pune's Chakan belt",
    image: img("1586528116311-ad8dd3c8310d"),
  },
  {
    title: "Built-to-Suit Industrial Facilities",
    subtitle: "Designed around your operations, delivered on schedule",
    image: img("1565008447742-97f6f38c985c"),
  },
  {
    title: "End-to-End EPC Expertise",
    subtitle: "From land to keys — one accountable partner",
    image: img("1541888946425-d81bb19240f5"),
  },
];

export const about = {
  heading: "Agastya",
  intro:
    "Agastya is a Pune-based industrial real-estate company focused on one promise — Build with Trust. Working across Land, Investment and Growth, we help businesses and investors secure industrial plots and build Grade A warehousing and manufacturing facilities in the Chakan industrial belt.",
  more:
    "From land identification and approvals to engineering, construction and facility management, our integrated team takes ownership of every stage. Transparent processes, quality construction and long-term partnerships are at the core of how we work.",
  image: img("1553413077-190dd305871c", 1200),
  values: [
    { title: "Integrity", text: "Clear titles, transparent dealings and honest timelines." },
    { title: "Quality", text: "Grade A specifications and statutory compliance as standard." },
    { title: "Partnership", text: "Long-term relationships built on delivery, not promises." },
    { title: "Sustainability", text: "Green building practices and responsible development." },
  ],
};

export type Solution = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  image: string;
};

export const solutions: Solution[] = [
  {
    slug: "logistics-parks",
    title: "Logistics Parks",
    short: "Multi-tenant Grade A logistics parks at strategic transport corridors.",
    description:
      "Our logistics parks are located on key highway and industrial corridors, offering ready-to-move-in and built-to-suit warehousing with modern infrastructure, 24x7 security and scalable layouts.",
    points: [
      "Strategic locations near highways, ports and consumption hubs",
      "High clear heights, FM2-grade flooring and ample dock levellers",
      "Wide internal roads and dedicated truck parking",
      "Fire-safety systems compliant with NBC norms",
    ],
    image: img("1494412574643-ff11b0a5c1c3", 1200),
  },
  {
    slug: "industrial-facilities",
    title: "Industrial Facilities",
    short: "Built-to-suit manufacturing and assembly facilities.",
    description:
      "We develop custom industrial facilities designed around your process flow — from light assembly units to heavy manufacturing plants — with utilities, approvals and compliance handled for you.",
    points: [
      "Built-to-suit design aligned to process and machinery",
      "Power, water and utility infrastructure planning",
      "Statutory approvals and environmental clearances",
      "Lease and sale-and-leaseback models",
    ],
    image: img("1581091226825-a6a2a5aee158", 1200),
  },
  {
    slug: "epc",
    title: "EPC",
    short: "Designing, bidding and delivering custom construction projects.",
    description:
      "Our Engineering, Procurement & Construction team delivers turnkey projects with strict adherence to safety standards, quality benchmarks and timelines.",
    points: [
      "Compliance with all applicable safety standards",
      "Warehouse construction as per Bureau of Indian Standards norms",
      "Pre-engineered building (PEB) and RCC expertise",
      "Single-point accountability from design to handover",
    ],
    image: img("1504307651254-35680f356dfd", 1200),
  },
  {
    slug: "value-added-services",
    title: "Value Added Services",
    short: "Integrated facility management services for every park.",
    description:
      "Beyond construction, we keep your facility running — with facility management, security, housekeeping, maintenance and tenant support under one roof.",
    points: [
      "Integrated facility management",
      "24x7 security and surveillance",
      "Preventive and breakdown maintenance",
      "Solar rooftop and energy-efficiency solutions",
    ],
    image: img("1587293852726-70cdb56c2866", 1200),
  },
];

// PLACEHOLDER figures — replace with Agastya's real numbers.
export const stats = [
  { value: 5, suffix: "+", label: "Million sq ft\nunder development" },
  { value: 50, suffix: "+", label: "Passionate\nprofessionals" },
  { value: 10, suffix: "+", label: "Years of\nexperience" },
  { value: 1, suffix: "", label: "Office in\nPune" },
];

export type Park = {
  name: string;
  state: string;
  location: string;
  area: string;
  status: "Operational" | "Under Development" | "Upcoming" | "Plots Available";
  highlights: string[];
  lat: number;
  lng: number;
};

// Agastya's presence is in Pune (Chakan) only.
// Details from public listings for Balaji Industrial Park, Kuruli (Chakan) — confirm before launch.
export const parks: Park[] = [
  {
    name: "Balaji Industrial Park – Kuruli, Chakan",
    state: "Pune, Maharashtra",
    location: "Kuruli, Chakan, Pune",
    area: "Plots of 11,000 – 40,000 sq ft",
    status: "Plots Available",
    highlights: [
      "Approx. 500 m from the Pune–Nashik Highway",
      "In the Chakan industrial belt, near Chakan MIDC",
      "Industrial plots for manufacturing and warehousing",
      "Close to major auto & engineering manufacturers",
    ],
    lat: 18.7805,
    lng: 73.8445,
  },
];

export const mapView = { center: [18.76, 73.86] as [number, number], zoom: 11 };

export const sectors = [
  {
    title: "Auto & Ancillary",
    text: "Facilities engineered for automotive OEMs and component makers — heavy floor loads, crane provisions and just-in-time logistics layouts.",
  },
  {
    title: "Consumer Goods",
    text: "Distribution centres for FMCG and consumer durables with high-throughput docks and racking-ready designs.",
  },
  {
    title: "E-Commerce",
    text: "Fulfilment and sortation centres close to demand clusters, with mezzanine options and round-the-clock operations.",
  },
  {
    title: "Logistics & 3PL",
    text: "Flexible multi-client warehouses for third-party logistics providers with scalable, modular bays.",
  },
  {
    title: "Pharma & Cold Chain",
    text: "Temperature-controlled and GMP-ready spaces for pharmaceutical and perishable goods.",
  },
];

export const impact = {
  heading: "People, Planet & Positive Impact",
  text: "At Agastya, we are committed to environmental, social and governance (ESG) practices that create lasting value for our partners, investors, employees and the communities we work in. We believe in development without displacement and in building spaces that are greener, safer and more sustainable.",
  image: img("1473341304170-971dccb5ac1e", 1200),
  pillars: [
    { title: "Green Buildings", text: "Designs targeting green building certification, rooftop solar and rainwater harvesting." },
    { title: "Safety First", text: "Zero-harm culture on every site with rigorous safety audits and training." },
    { title: "Community", text: "Local employment, skill development and support for surrounding communities." },
    { title: "Governance", text: "Transparent, ethical and compliant business conduct at every level." },
  ],
};

export const team = [
  {
    name: "Bholessh Jadhav",
    role: "Director",
    email: site.emails.director,
    altEmail: site.emails.bholessh,
    phone: site.phone,
    photo: "/team/bholessh-jadhav.jpg",
  },
];

export const images = {
  banner: img("1586528116311-ad8dd3c8310d"),
  careers: img("1542744173-8e7e53415bb0", 1600),
  contact: img("1497366216548-37526070297c", 1600),
  parks: img("1601584115197-04ecc0da31d7", 1600),
  team: img("1600880292203-757bb62b4baf", 1600),
  services: img("1513828583688-c52646db42da", 1600),
};

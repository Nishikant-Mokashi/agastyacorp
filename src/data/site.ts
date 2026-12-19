// ─────────────────────────────────────────────────────────────
// All Agastya Corp website content lives here.
// Company text is taken from the Agastya Corp Corporate Profile.
// ─────────────────────────────────────────────────────────────

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const site = {
  name: "Agastya Corp",
  legalName: "Agastya Corp",
  tagline: "Build with Trust",
  motto: "Build with Trust. Develop with Vision.",
  domain: "agastyacorp.com",
  url: "https://www.agastyacorp.com",
  // Public contact details: enquiry email, website and two phone numbers only.
  email: "info@agastyacorp.com",
  phones: ["+91 95271 31666", "+91 97643 11951"],
  pillars: "Investment • Development • Infrastructure",
  sectorsLine: "Real Estate | Industrial | Residential",
  copyrightYear: 2026,
  description:
    "Agastya Corp is a principal-led real estate investment and development company pursuing strategic industrial and residential opportunities across Pune and Maharashtra's key growth corridors.",
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export type Solution = {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  image: string;
};

// The four business verticals from the corporate profile.
export const solutions: Solution[] = [
  {
    slug: "industrial-logistics",
    number: "01",
    title: "Industrial & Logistics",
    short: "Industrial land, manufacturing and logistics-oriented development.",
    description:
      "We pursue industrial land and estate opportunities in Pune's manufacturing corridors — evaluating sites for manufacturing, logistics and warehousing development, and aggregating land strategically for industrial parks.",
    points: [
      "Industrial land and estate opportunities",
      "Manufacturing and logistics-oriented development",
      "Industrial parks and warehousing projects",
      "Strategic land aggregation and project evaluation",
    ],
    image: img("1494412574643-ff11b0a5c1c3", 1600),
  },
  {
    slug: "residential-mixed-use",
    number: "02",
    title: "Residential & Mixed-Use",
    short: "Residential land and development opportunities in urban growth corridors.",
    description:
      "We evaluate residential land with a project-oriented lens, exploring joint development and strategic partnerships across urban growth corridors in Pune, PCMC and the Alibag–Raigad region.",
    points: [
      "Residential land and development opportunities",
      "Project-oriented land evaluation",
      "Potential joint development and strategic partnerships",
      "Urban growth corridor opportunities",
    ],
    image: img("1600585154340-be6161a56a0c", 1600),
  },
  {
    slug: "real-estate-investment",
    number: "03",
    title: "Real Estate Investment",
    short: "Identifying and assessing strategic assets for long-term value.",
    description:
      "We identify and assess strategic real estate assets, pursue investment and acquisition opportunities, and apply a development-feasibility and value-creation approach with long-term portfolio thinking.",
    points: [
      "Identification and assessment of strategic assets",
      "Investment and acquisition opportunities",
      "Development feasibility and value-creation approach",
      "Long-term asset and portfolio thinking",
    ],
    image: img("1560179707-f14e90ef3623", 1600),
  },
  {
    slug: "development-partnerships",
    number: "04",
    title: "Development & Partnerships",
    short: "Joint ventures, co-development and project collaboration.",
    description:
      "We bring development concepts to life through collaboration — joint ventures and co-development with landowners, institutions and corporates, coordinated through relevant specialists.",
    points: [
      "Development concepts and project collaboration",
      "Joint venture and co-development discussions",
      "Institutional, landowner and corporate partnerships",
      "Project coordination through relevant specialists",
    ],
    image: img("1521791136064-7986c2920216", 1600),
  },
];

// "Our Services"
export const services = [
  { title: "Land Aggregation", text: "Consolidating contiguous land parcels into development-ready holdings for industrial and residential projects." },
  { title: "Land Acquisition", text: "Identifying, evaluating and acquiring land with clear title and strong development potential." },
  { title: "Industrial Park Development", text: "Planning and developing industrial parks in Pune's manufacturing corridors such as Chakan and Talegaon." },
  { title: "Infrastructure Development", text: "Roads, utilities and site infrastructure that make land ready for industry and occupiers." },
  { title: "Plots for Small & Medium Industries", text: "Providing small land parcels and industrial plots suited to small and medium-scale industries." },
  { title: "Complete Warehouse Solutions", text: "Industrial sheds and warehouses, including built-to-suit facilities, from land to handover." },
  { title: "Commercial & Residential Projects", text: "Commercial and residential developments, bungalow plots and urban growth-corridor projects." },
];

export const nav: NavItem[] = [
  {
    label: "Our Company",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Our Leadership", href: "/team" },
      { label: "Our Approach", href: "/approach" },
      { label: "Our Impact", href: "/impact" },
    ],
  },
  {
    label: "Business Verticals",
    href: "/services",
    children: [
      { label: "Our Services", href: "/services#services" },
      { label: "All Verticals", href: "/services#verticals" },
      ...solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
    ],
  },
  {
    label: "Projects",
    href: "/parks",
    children: [
      { label: "Industrial Projects", href: "/parks#industrial" },
      { label: "Residential Projects", href: "/parks#residential" },
    ],
  },
  { label: "Markets", href: "/markets" },
  {
    label: "Contact Us",
    href: "/contact",
    children: [
      { label: "Get in Touch", href: "/contact" },
      { label: "Partner With Us", href: "/contact#site-visit" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export const heroSlides = [
  {
    label: "Land",
    title: "Land with enduring value.",
    subtitle: "Strategic land aggregation and acquisition across Pune and Maharashtra's key growth corridors.",
    image: img("1500382017468-9049fed747ef", 2400),
  },
  {
    label: "Investment",
    title: "Investment-led. Principal-driven.",
    subtitle: "We approach real estate as owners and investors — not simply as intermediaries.",
    image: img("1449157291145-7efd050a4d0e", 2400),
  },
  {
    label: "Development",
    title: "Build with trust. Develop with vision.",
    subtitle: "From land potential to project execution, guided by disciplined due diligence.",
    image: img("1541888946425-d81bb19240f5", 2400),
  },
  {
    label: "Industrial",
    title: "Industrial & logistics, done right.",
    subtitle: "Industrial parks, warehousing and plots in the Chakan & Talegaon manufacturing belt.",
    image: img("1494412574643-ff11b0a5c1c3", 2400),
  },
];

export const marqueeWords = ["Land", "Investment", "Growth", "Industrial", "Logistics", "Residential", "Infrastructure", "Partnerships"];

export const about = {
  heading: "Who We Are",
  intro:
    "Agastya Corp is an investment-led real estate and development company focused on identifying, evaluating and pursuing strategic opportunities across the industrial and residential sectors. We approach real estate from an ownership, investment and development perspective — with an emphasis on land strategy, project potential, long-term value creation and strong execution.",
  more:
    "Our business philosophy is built around taking a principal-led view of opportunities: understanding the asset, assessing its development potential, structuring the right approach and working with relevant stakeholders to move opportunities forward.",
  positioning:
    "We seek to participate in the real estate value chain as an investment and development-oriented enterprise — not simply as an intermediary.",
  image: img("1503387762-592deb58ef4e", 1400),
  imageAlt: img("1497366811353-6870744d04b2", 1000),
  quoteImage: img("1488972685288-c3fd157d7c7a", 2400),
  ctaImage: img("1470723710355-95304d8aece4", 2400),
  // "Our Business Identity"
  values: [
    { title: "Investment-Led", text: "A focus on strategic real estate assets, investment potential and long-term value." },
    { title: "Development-Focused", text: "An approach centred on land potential, project planning and development opportunities." },
    { title: "Sector-Diversified", text: "Engagement across industrial, logistics, commercial and residential real estate." },
    { title: "Partnership-Driven", text: "Building productive relationships with landowners, institutions, developers and corporate occupiers." },
  ],
};

export const vision = [
  {
    title: "Our Vision",
    text: "To establish Agastya Corp as a respected real estate investment and development enterprise, contributing to the growth of industrial and residential infrastructure.",
  },
  {
    title: "Our Mission",
    text: "To identify meaningful real estate opportunities, apply disciplined investment thinking and create value through strategic development and partnerships.",
  },
  {
    title: "Our Commitment",
    text: "We believe in informed decisions, responsible development, credible relationships and a long-term approach to value creation.",
  },
];

// "Investment & Development Framework"
export const framework = [
  { step: "01", title: "Strategy", text: "Define the investment thesis, sector, geography, asset type and development objective." },
  { step: "02", title: "Opportunity", text: "Identify land and real estate opportunities that align with the stated strategy and project requirements." },
  { step: "03", title: "Evaluation", text: "Review location, access, land use, title information, planning parameters, feasibility and commercial considerations with appropriate professional inputs." },
  { step: "04", title: "Structuring", text: "Explore suitable acquisition, investment, joint venture or development structures, subject to approvals and due diligence." },
  { step: "05", title: "Execution", text: "Coordinate with landowners, consultants, legal and technical experts, development partners and other stakeholders." },
];

export const principles = [
  "Commercial discipline",
  "Long-term value orientation",
  "Transparent engagement",
  "Responsible development",
  "Professional due diligence",
  "Strategic partnerships",
];

export const disclaimer =
  "All investments, acquisitions and development activities are subject to project-specific approvals, independent professional advice and legal, technical and financial due diligence.";

// "Geographic Focus"
export const markets = {
  intro:
    "Our current focus includes Pune and key growth corridors across Maharashtra, with selected opportunities in the Alibag and Raigad region. Geographic priorities may evolve in line with investment strategy and project requirements.",
  regions: [
    { title: "Pune & PCMC", text: "Industrial, residential and urban growth opportunities.", image: img("1582407947304-fd86f028f716", 1200) },
    { title: "Chakan & Talegaon", text: "Industrial, manufacturing, logistics and warehousing potential.", image: img("1586528116311-ad8dd3c8310d", 1200) },
    { title: "Alibag & Raigad", text: "Selected land, residential and destination development opportunities.", image: img("1507525428034-b723cf961d3e", 1200) },
  ],
};

// "Who We Engage With"
export const sectors = [
  { title: "Corporate Groups", text: "Businesses evaluating expansion, land acquisition or built-environment requirements." },
  { title: "Institutional & Private Investors", text: "Capital partners exploring real estate investment and development opportunities." },
  { title: "Industrial & Residential Developers", text: "Development partners seeking strategic land, project and co-development opportunities." },
  { title: "Landowners & Project Partners", text: "Stakeholders interested in structured acquisition, joint development or strategic collaboration." },
];

export const engageClosing =
  "Our objective is to build enduring partnerships around well-considered assets and viable development opportunities.";

// Factual figures only (from the corporate profile).
export const stats = [
  { value: 4, suffix: "", label: "Business\nverticals" },
  { value: 3, suffix: "", label: "Focus\nmarkets" },
  { value: 5, suffix: "", label: "Step investment\nframework" },
  { value: 4, suffix: "", label: "Partner\ngroups" },
];

export type Park = {
  name: string;
  category: "Industrial" | "Residential";
  state: string;
  location: string;
  area: string;
  status: "Operational" | "Under Development" | "Upcoming" | "Plots Available";
  highlights: string[];
  lat: number;
  lng: number;
};

// Current project presence: Chakan, Pune.
// Details from public listings for Balaji Industrial Park, Kuruli (Chakan) — confirm before launch.
export const parks: Park[] = [
  {
    name: "Balaji Industrial Park – Kuruli, Chakan",
    category: "Industrial",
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

export const impact = {
  heading: "Responsible Development",
  text: "We believe in informed decisions, responsible development, credible relationships and a long-term approach to value creation. Every opportunity we pursue is evaluated for its impact on landowners, communities and the environment, and is subject to project-specific approvals and professional due diligence.",
  image: img("1500382017468-9049fed747ef", 1600),
  pillars: [
    { title: "Responsible Development", text: "Development that respects land, communities and the environment." },
    { title: "Transparent Engagement", text: "Clear, honest dealings with landowners, partners and investors." },
    { title: "Professional Due Diligence", text: "Legal, technical and financial review before every commitment." },
    { title: "Long-Term Value", text: "Decisions guided by enduring value, not short-term gains." },
  ],
};

export const team = [
  {
    name: "Bholessh Jadhav",
    role: "Director",
    photo: "/team/bholessh-jadhav.jpg",
    bio: [
      "Mr. Bholessh Jadhav leads Agastya Corp, an industrial real estate company focused on large-scale land aggregation, acquisition and development opportunities across India.",
      "His vision is to simplify how multinational corporations, foreign investors, institutional developers, logistics companies and manufacturers acquire land in India. Industrial land acquisition often involves fragmented ownership, multiple negotiations, documentation complexities, regulatory requirements and demanding execution timelines — Agastya Corp aims to provide a single, coordinated point of contact for the entire acquisition process.",
    ],
    focus: [
      "Large-scale industrial land sourcing and aggregation",
      "Landowner coordination and commercial negotiations",
      "Industrial and logistics park land identification",
      "Joint ventures and land development opportunities",
      "Due diligence, documentation and approval coordination",
      "Transaction structuring and execution support",
    ],
    closing:
      "Building on experience in Pune's industrial markets, Agastya Corp is expanding its institutional land aggregation network across India, and welcomes acquisition mandates, strategic partnerships and collaborations with Indian and international investors.",
  },
];

export const images = {
  banner: img("1449157291145-7efd050a4d0e", 2000),
  careers: img("1556761175-5973dc0f32e7", 2000),
  contact: img("1486406146926-c627a92ad1ab", 2000),
  parks: img("1517089596392-fb9a9033e05b", 2000),
  team: img("1497366811353-6870744d04b2", 2000),
  services: img("1541888946425-d81bb19240f5", 2000),
  approach: img("1503387762-592deb58ef4e", 2000),
  markets: img("1582407947304-fd86f028f716", 2000),
};

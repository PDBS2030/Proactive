export const NAV = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
] as const;

export const HERO = {
  title: "Creating Landmark Projects Through Integrated Design-Build Leadership",
  intro: "Proactive combines strategic planning, architectural excellence, and construction expertise to deliver projects with certainty, quality, and value.",
  alt: "Aerial views of a glass tower, a house with a pool and a timber frame going up.",
};

export const OFFERINGS = {
  heading: "Our services",
  items: [
    {
      title: "Architecture & Design",
      text: "Design that is priced and buildable from day one.",
      href: "/services#architecture",
      image: "/assets/offerings-architecture.jpg",
      alt: "A two-storey stone and stucco home with a dark hipped roof and large black-framed windows, lit warmly at dusk.",
    },
    {
      title: "Design-Build",
      text: "One contract, one accountable team.",
      href: "/services#design-build",
      image: "/assets/offerings-design-build-framing.jpg",
      alt: "The timber framing of a two-storey interior under construction, with trusses, ductwork, a steel beam and a ladder.",
    },
    {
      title: "Construction Management",
      text: "Expert oversight, on your side.",
      href: "/services#construction-management",
      image: "/assets/offerings-construction-management.jpg",
      alt: "A two-storey brick and panel building with a glazed entrance, seen across its parking lot under an overcast sky.",
    },
  ],
};

/** `key` names the tab; `projectId` is the real project shown as featured until one is picked in the admin; its photos are in /assets/gallery/<folder, or the key>. */
export type ProjectTab = { key: string; label: string; featured: string; folder?: string; projectId?: string };

export const PROJECT_TABS: ProjectTab[] = [
  { key: "explore", label: "Explore Projects", featured: "Projects coming soon", projectId: "p3" },
  { key: "residential", label: "Residential", featured: "Projects coming soon", projectId: "p1" },
  { key: "commercial", label: "Commercial/Office", featured: "Projects coming soon", projectId: "p10" },
  { key: "healthcare", label: "Healthcare", featured: "Projects coming soon", folder: "loft" },
  { key: "religious", label: "Religious", featured: "Projects coming soon", folder: "landmark" },
  { key: "hospitality", label: "Hospitality/Retail", featured: "Projects coming soon", folder: "commercial", projectId: "p12" },
];

/** The five categories that each have one featured property in the admin ("Explore Projects" is only where the gallery starts). */
export const FEATURE_TABS = PROJECT_TABS.filter((t) => t.key !== "explore").sort((a, b) => a.label.localeCompare(b.label));

/** Slide layout of every gallery: a large photo, then pairs, as on the reference site. */
export const GALLERY_LAYOUT: Array<{ kind: "big" | "pair"; count: number }> = [
  { kind: "big", count: 1 },
  { kind: "pair", count: 2 },
  { kind: "pair", count: 2 },
  { kind: "big", count: 1 },
  { kind: "pair", count: 2 },
  { kind: "pair", count: 2 },
];

export const PROCESS = {
  title: "15 Steps | 3 Phases",
  lead: "Our seamless design-build process:",
  phases: [
    { title: "Phase 1", steps: "Steps 1-5", name: "Preliminary Study" },
    { title: "Phase 2", steps: "Steps 6-10", name: "Design Development" },
    { title: "Phase 3", steps: "Steps 11-15", name: "Construction" },
  ],
  cta: { label: "Learn more about our process", href: "/process" },
};

export const INSIGHTS = {
  eyebrow: "PDBS news & events",
  heading: "What’s Happening at PDBS",
  items: [
    {
      image: "/assets/insights/ai-local-visibility-cover.webp",
      date: "October 14, 2026",
      iso: "2026-10-14",
      title: "ChatGPT recommended just 1.2% of local business locations. Is yours one of them?",
      href: "/insights/chatgpt-recommended-just-1-2-percent-of-local-business-locations",
    },
    {
      image: "/assets/insights/small-business-ai-cover.webp",
      date: "October 8, 2026",
      iso: "2026-10-08",
      title: "Where AI pays off for small businesses, and where it doesn't yet",
      href: "/insights/where-ai-pays-off-for-small-businesses",
    },
    {
      image: "/assets/insights/agent-gates-cover.webp",
      date: "October 8, 2026",
      iso: "2026-10-08",
      title: "From pilot to production: the evaluation and governance gates every AI agent needs",
      href: "/insights/from-pilot-to-production-the-gates-every-ai-agent-needs",
    },
  ],
};

export const FAQS = {
  eyebrow: "Frequently Asked Questions",
  title: "FAQs",
  cta: { label: "Contact us", href: "/contact" },
  items: [
    {
      q: "What is the PDBS Advantage?",
      a: "PDBS’s advantage includes national buying power, value-engineered design, collaborative expertise, nontraditional buyout, and contract pricing based on integrated preliminary design at no cost.",
    },
    {
      q: "What is PDBS’s track record for repeat business?",
      a: "We take pride in our 80-90% repeat business rate – a testament to our commitment to forging lasting relationships and ensuring high client satisfaction.",
    },
  ],
};

export const FOOTER = {
  office: "6505 Liberty Road,\nBaltimore, MD 21207",
  email: "info@proactivedbs.com",
  phone: { label: "(443) 226-8700", href: "tel:+14432268700" },
  credit: { label: "Designed by MAYRIAN", href: "https://www.mayrian.com/" },
};

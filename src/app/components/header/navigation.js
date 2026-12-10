// Change header labels and destinations here. Work items are placeholders.

// Every service page lives under this base. Change it once if your route folder is named differently
// (e.g. "/services"). Individual pages are then  <base>/<slug>.
export const SERVICES_BASE = "/Services";
const s = (slug) => `${SERVICES_BASE}/${slug}`;

// tag types: "new" (soft pill) and "hot" (solid pill)
const NEW = { label: "New", type: "new" };
const DEMANDED = { label: "Most demanded", type: "hot" };
const BESTSELLER = { label: "Bestseller", type: "hot" };

// Services mega menu: groups, items, routes. Add, remove or reorder freely.
export const serviceGroups = [
  {
    title: "Strategy & Brand",
    description: "Direction, story and content that make a brand stick.",
    items: [
      {
        label: "AI Generated Videos",
        href: s("ai-generated-videos"),
        tag: NEW,
      },
      { label: "Creative & Communication", href: s("creative-communication") },
      { label: "Content Marketing", href: s("content-marketing") },
      { label: "Reputation Management", href: s("reputation-management") },
    ],
  },
  {
    title: "SEO & Performance",
    description: "Be found first, then turn attention into enquiries.",
    items: [
      { label: "SEO Services", href: s("seo-services") },
      { label: "AEO Services", href: s("aeo-services"), tag: NEW },
      {
        label: "Generative Engine Optimization",
        href: s("generative-engine-optimization"),
        tag: NEW,
      },
      {
        label: "Performance Marketing",
        href: s("performance-marketing"),
        tag: DEMANDED,
      },
      { label: "ChatGPT Ads", href: s("chatgpt-ads"), tag: NEW },
      { label: "Search Engine Marketing", href: s("search-engine-marketing") },
      { label: "Digital Marketing", href: s("digital-marketing") },
      { label: "Ad Management", href: s("ad-management") },
    ],
  },
  {
    title: "Social",
    description: "Creators, video and paid social that move people.",
    items: [
      { label: "Social Media Marketing", href: s("social-media-marketing") },
      { label: "Influencer Marketing", href: s("influencer-marketing") },
      { label: "UGC Video", href: s("ugc-video") },
      { label: "Vox Pop Videos", href: s("vox-pop-videos"), tag: NEW },
      {
        label: "BGC (Brand Generated Content)",
        href: s("brand-generated-content"),
      },
      {
        label: "Social + Performance Combo",
        href: s("social-performance-combo"),
        tag: BESTSELLER,
      },
    ],
  },
  {
    title: "Web & Apps",
    description: "Fast sites and products built to convert.",
    items: [
      { label: "Website Development", href: s("website-development") },
      {
        label: "Web Application Development",
        href: s("web-application-development"),
      },
      {
        label: "Managed IT Services",
        href: s("managed-it-services"),
        tag: NEW,
      },
    ],
  },
];

export const navigation = [
  { label: "Home", href: "/" },
  // `mega: true` opens the services panel instead of navigating. href is used by "View all services".
  { label: "Services", href: SERVICES_BASE, mega: true },
  {
    label: "See our work",
    children: [
      {
        label: "Brand strategy",
        href: "/work/brand-strategy",
        description: "Ideas with a clear direction.",
      },
      {
        label: "Paid media",
        href: "/work/paid-media",
        description: "Campaigns built for growth.",
      },
      {
        label: "Content & creative",
        href: "/work/creative",
        description: "Work that makes an impression.",
      },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Brands", href: "/brands" },
];

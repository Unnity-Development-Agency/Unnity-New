import catalogue from "../services/service-catalogue.json";
// Change header labels and destinations here. Work items are placeholders.

// Every service page lives under this base. Change it once if your route folder is named differently
// (e.g. "/services"). Individual pages are then  <base>/<slug>.
export const SERVICES_BASE = "/services";

const tags = {
  "google-ads": "Trending", "meta-ads": "Trending",
  "chatgpt-ads": "New", "ai-generated-videos": "New", "vox-pop-videos": "New",
  "social-performance-combo": "Bestseller",
};

function menuItem({ name, slug, href }) {
  const children = catalogue.filter(item => item.parent === name);
  const label = tags[slug];
  return {
    label: name, href, slug,
    tag: label && { label, type: label === "New" ? "new" : label === "Trending" ? "trending" : "hot" },
    children: children.length ? children.map(menuItem) : undefined,
  };
}

const auditHeadings = new Set(["Google My Business Audit", "Website Audit", "Website Maintenance"]);

function flatMenu(services) {
  return services.filter(item => !item.parent || auditHeadings.has(item.name)).map(item => {
    if (auditHeadings.has(item.name)) return { ...menuItem(item), heading: true };
    const entry = menuItem(item);
    if (entry.children) entry.children = entry.children.filter(child => !auditHeadings.has(child.label));
    if (!entry.children?.length) entry.children = undefined;
    return entry;
  });
}

export const serviceGroups = [
  ["Performance Marketing", "googleads"],
  ["Web & Apps", "react"],
  ["Social", "instagram"],
  ["Strategy & Brand", "figma"],
].map(([category, brand]) => {
  const services = catalogue.filter(item => item.category === category);
  return {
    id: category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title: category === "Web & Apps" ? "Web & App Development" : category,
    brand,
    count: services.length,
    items: flatMenu(services),
  };
});

export const navigation = [
  { label: "Home", href: "/" },
  // `mega: true` opens the services panel instead of navigating. href is used by "View all services".
  { label: "Services", href: SERVICES_BASE, mega: true },
  {
    id: "work",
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
  {
    id: "countries",
    label: "Served Country",
    children: [
      { label: "United States", href: "/countries/united-states", flag: "us" },
      { label: "Australia", href: "/countries/australia", flag: "au" },
      { label: "Singapore", href: "/countries/singapore", flag: "sg" },
      { label: "UAE (Dubai)", href: "/countries/united-arab-emirates", flag: "ae" },
      { label: "United Kingdom", href: "/countries/united-kingdom", flag: "gb" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Brands", href: "/brands" },
];

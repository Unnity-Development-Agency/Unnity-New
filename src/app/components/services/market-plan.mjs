import { examples } from "./market-examples.mjs";
import { playbooks } from "./service-playbooks.mjs";
import { projectScope } from "./project-scope.js";
import { slugify } from "../../../lib/paths.mjs";

const indiaMarketplaces = new Set(["flipkart-ads", "blinkit-ads", "myntra-ads", "meesho-ads"]);
const domesticBriefs = new Set(["Delhi", "Noida", "Gurugram", "Faridabad", "Lucknow"]);

// The public renderer uses market slugs. The editor can pass a display name.
export function marketExample(city, country) {
  const key = country === "UAE" || country === "UAE (Dubai)" ? "united-arab-emirates" : slugify(country || "india");
  return examples[key]?.[city];
}

export function targetsIndia(slug, country) {
  return Boolean(country && country !== "india" && country !== "India" && indiaMarketplaces.has(slug));
}

export function marketReady(city, slug, country) {
  if (!marketExample(city, country) && (country || !domesticBriefs.has(city))) return false;
  if (!slug) return true;
  const plan = playbooks[slug];
  return Boolean(plan?.action && plan.metric && plan.intro && projectScope[slug] && !targetsIndia(slug, country));
}

export function marketService(service, city, country, label) {
  const { slug, name } = service;
  const area = label ? city + ", " + label : city;
  const india = targetsIndia(slug, country);
  const serviceTitle = slug === "seo-optimization" ? "SEO Services"
    : slug === "google-ads" ? "Google Ads Management"
    : slug === "ai-generated-videos" ? "AI Video Production" : name;
  const intro = playbooks[slug]?.intro || service.intro || service.summary;
  const seoTitle = india ? serviceTitle + " for India | " + area
    : serviceTitle + " for " + area;
  return {
    ...service, city, country, countryName: label, seoTitle,
    marketHeading: india ? "for India" : undefined,
    intro: india ? "For teams in " + city + " selling through an eligible Indian marketplace account. " + intro : intro,
    solutionsIntro: service.solutionsIntro || service.intro,
    description: seoTitle + ". " + intro,
  };
}

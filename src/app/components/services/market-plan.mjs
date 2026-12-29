import { searchMetadata } from "./search-copy.mjs";
import { examples } from "./market-examples.mjs";
import { playbooks } from "./service-playbooks.mjs";
import { projectScope } from "./project-scope.js";
import { slugify } from "../../../lib/paths.mjs";

import { targetsIndia } from "./market-availability.mjs";
export { targetsIndia };
const domesticBriefs = new Set(["Delhi", "Noida", "Gurugram", "Faridabad", "Lucknow"]);

// The public renderer uses market slugs. The editor can pass a display name.
export function marketExample(city, country) {
  const key = country === "UAE" || country === "UAE (Dubai)" ? "united-arab-emirates" : slugify(country || "india");
  return examples[key]?.[city];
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
  const search = !india && searchMetadata({ slug, city, country, countryName: label });
  const intro = playbooks[slug]?.intro || service.intro || service.summary;
  const seoTitle = search?.seoTitle || name + (india ? " for India | " : " for ") + area;
  return {
    ...service, city, country, countryName: label, seoTitle,
    marketHeading: india ? "for India" : undefined,
    intro: india ? "For teams in " + city + " selling through an eligible Indian marketplace account. " + intro : intro,
    solutionsIntro: service.solutionsIntro || service.intro,
    description: search?.description || seoTitle + ". " + intro,
  };
}

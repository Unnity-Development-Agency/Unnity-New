import original from "./countries.json";
import data from "@/lib/published.json";
import { buildMarkets, slugify } from "@/lib/paths.mjs";
import { publicPath } from "@/lib/routes";
const [india, ...countries] = buildMarkets(original, data.markets);
export { countries };

export const countryLabel = country => country?.slug === "united-arab-emirates" ? "UAE" : country?.name;
export const locationSlug = slugify;
export function countryBySlug(slug) { return countries.find(country => country.slug === slug); }
export function countryCity(country, slug) { return country?.cities.find(city => locationSlug(city) === slug); }

// Older CMS snapshots can still include the retired test entry.
export const cities = india.cities.filter(city => locationSlug(city) !== "rajsthan");

export function originalPath(city = "Delhi", slug = "", country) {
  if (country) return `/services/${country}/${locationSlug(city)}` + (slug ? `/${slug}` : "");
  const base = city === "Delhi" ? "/services" : "/services/" + locationSlug(city);
  return slug ? base + "/" + slug : base;
}

export function cityFromSlug(slug) {
  return cities.find(city => locationSlug(city) === slug);
}

export function cityPath(...args) { return publicPath(originalPath(...args)); }

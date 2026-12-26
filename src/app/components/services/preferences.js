import { internal } from "@/lib/routes";
import { languages } from "./languages";
import { countries } from "./locations";
import { cities, cityFromSlug, cityPath, countryBySlug, countryCity, locationSlug } from "./locations";

export const markets = [{ name: "India", slug: "india", cities }, ...countries];
export const preferenceCookie = "unnity_market";

export function parsePreference(value) {
  const [slug, place, language] = (value || "").split(".");
  const market = markets.find(item => item.slug === slug);
  const city = countryCity(market, place);
  if (!city) return null;
  return { market, city, language: Object.hasOwn(languages, language) ? language : "en" };
}

export function preferenceValue({ market, city, language }) {
  return [market.slug, locationSlug(city), language].join(".");
}

export function serviceRoute(pathname) {
  const [, base, first, second, third] = internal(pathname).split("/");
  if (base?.toLowerCase() !== "services") return null;
  const country = countryBySlug(first);
  if (country) return { market: country, city: countryCity(country, second) || country.cities[0], slug: third };
  const city = cityFromSlug(first);
  return { market: markets[0], city: city || "Delhi", slug: city ? second : first, generic: !city };
}

export function preferredPath({ market, city }, slug = "") {
  return cityPath(city, slug, market.slug === "india" ? undefined : market.slug);
}

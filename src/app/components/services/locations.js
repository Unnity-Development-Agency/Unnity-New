import countries from "./countries.json";

export const countryLabel = country => country?.slug === "united-arab-emirates" ? "UAE" : country?.name;
export const locationSlug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export function countryBySlug(slug) { return countries.find(country => country.slug === slug); }
export function countryCity(country, slug) { return country?.cities.find(city => locationSlug(city) === slug); }

export const cities = ["Delhi", "Noida", "Gurugram", "Faridabad", "Lucknow"];

export function cityPath(city = "Delhi", slug = "", country) {
  if (country) return `/services/${country}/${locationSlug(city)}` + (slug ? `/${slug}` : "");
  const base = city === "Delhi" ? "/services" : "/services/" + city.toLowerCase();
  return slug ? base + "/" + slug : base;
}

export function cityFromSlug(slug) {
  return cities.find(city => city.toLowerCase() === slug);
}

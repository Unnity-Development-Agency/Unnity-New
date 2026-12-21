export const cities = ["Delhi", "Noida", "Gurugram", "Faridabad", "Lucknow"];

export function cityPath(city = "Delhi", slug = "") {
  const base = city === "Delhi" ? "/Services" : "/Services/" + city.toLowerCase();
  return slug ? base + "/" + slug : base;
}

export function cityFromSlug(slug) {
  return cities.find(city => city.toLowerCase() === slug);
}

import countries from "../app/components/services/countries.json" with { type: "json" };
import { industries } from "../app/industry/industries.js";
import { buildMarkets, routeMap, slugify } from "./paths.mjs";

const pages = [
  ["/", "Home"], ["/services", "Services"], ["/contact", "Contact us"], ["/blog", "Blog"],
  ["/brands", "Brands"], ["/work/creative", "Content & creative"],
  ["/work/paid-media", "Paid media"], ["/work/brand-strategy", "Brand strategy"],
];
export function buildCatalog(state, specialists) {
  const markets = buildMarkets(countries, state.markets);
  const locations = markets.flatMap(m => m.cities.map(city => ({
    city, country: m.name, market: m.slug,
    prefix: "/services" + (m.slug === "india" ? city === "Delhi" ? "" : "/" + slugify(city) : "/" + m.slug + "/" + slugify(city)),
  })));
  const rows = [
    ...pages.map(([key, name]) => ({ key, name, group: "Main pages" })),
    ...specialists,
    ...industries.map(i => ({ key: "/industry/" + i.slug, name: i.title, group: "Industries" })),
    ...markets.slice(1).map(m => ({ key: "/services/" + m.slug, name: m.name, group: "Countries" })),
    ...locations.slice(1).map(l => ({ key: l.prefix, name: l.city, group: "Cities" })),
  ];
  const { publicPath } = routeMap(state.routes, markets.map(m => m.slug));
  return { ...state, markets, locations, rows: rows.map(row => ({ ...row, url: publicPath(row.key) })) };
}


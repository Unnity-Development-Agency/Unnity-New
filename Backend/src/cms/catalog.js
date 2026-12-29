import { searchMetadata } from "../../../src/app/components/services/search-copy.mjs";
import { virtualFolders, pageKeys, mapping } from "../../../src/lib/url-manager.mjs";
import services from "../../../src/app/components/services/service-catalogue.json" with { type: "json" };
import countries from "../../../src/app/components/services/countries.json" with { type: "json" };
import { industries } from "../../../src/app/industry/industries.js";
import { buildMarkets, routeMap, slugify } from "../../../src/lib/paths.mjs";

const pages = [
  ["/", "Home"], ["/services", "Services"], ["/contact", "Contact us"], ["/blog", "Blog"],
  ["/brands", "Brands"], ["/work/creative", "Content & creative"],
  ["/work/paid-media", "Paid media"], ["/work/brand-strategy", "Brand strategy"],
];
export const sources = new Map();
const specialists = await Promise.all(services.map(async item => {
  const film = item.slug === "ai-generated-videos";
  const source = film ? item : (await import("../../../src/app/Services/" + item.slug + "/service.js")).service;
  sources.set(item.slug, source);
  const search = searchMetadata(item);
  return { key: "/services/" + item.slug, name: item.name, group: item.parent || item.category,
    title: search?.seoTitle || source.seoTitle || item.name + " Services in Delhi NCR", description: search?.description || source.description || item.summary };
}));

export function catalog(state) {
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

export function validate(state, action) {
  const { rows, markets, locations } = catalog(state);
  const row = rows.find(r => r.key === action.key) || (action.type==="rename" && virtualFolders.find(r=>r.key===action.key));
  if (action.type === "redirect") {
    state.redirects ||= {};
    if (!action.target) delete state.redirects[action.source];
    else {
      const {internal} = mapping({...state,markets});
      state.redirects[action.source] = {target:internal(action.target)};
    }
  } else if (action.type === "location") {
    const slug = action.market || slugify(action.country);
    const existing = markets.find(m => m.slug === slug);
    if (action.market ? !existing : existing || action.cities.length < 4) return "Choose a unique country and at least four cities.";
    const keys = [...(existing?.cities || []), ...action.cities].map(slugify);
    if (new Set(keys).size !== keys.length) return "Each city needs a unique URL in its country.";
    const prior = state.markets[slug];
    state.markets[slug] = { slug, name: existing?.name || action.country, cities: [...(prior?.cities || []), ...action.cities] };
  } else if (!row) return "Unknown page.";
  else if (action.type === "rename") {
    if (row.key === "/") return "The homepage is fixed.";
    const current = state.routes[row.key] || { slug: row.key.split("/").pop(), history: [] };
    if (current.slug === action.slug) return;
    const history = [...new Set([...current.history, current.slug])].filter(s => s !== action.slug);
    state.routes[row.key] = { slug: action.slug, history };
  } else {
    let path = row.key;
    if (action.location) {
      if (!locations.some(l => l.prefix === action.location) || !specialists.some(s => s.key === row.key)) return "Invalid service location.";
      path = action.location + row.key.slice("/services".length);
    }
    if (row.group === "Countries") return "Country URLs redirect to their first city.";
    if (Object.keys(action.fields).length) state.seo[path] = action.fields;
    else delete state.seo[path];
    return;
  }
  return checkRoutes(state);
}

export function checkRoutes(state) {
  const data = catalog(state);
  const used = new Set(["/admin","/api","/countries","/growth-review","/opengraph-image","/images","/fonts","/services/delhi","/services/india",
    "/services/web-application-development","/services/managed-it-services"]);
  for (const { key } of [...data.rows,...virtualFolders]) {
    const entry = state.routes[key];
    const parent = key.slice(0, key.lastIndexOf("/") + 1);
    for (const slug of new Set([key.split("/").pop(), ...(entry ? [entry.slug, ...entry.history] : [])])) {
      if (used.has(parent + slug)) return "This URL is already used or reserved by a redirect.";
      used.add(parent + slug);
    }
  }
  const redirects = Object.entries(state.redirects || {});
  if (!redirects.length) return;
  const {internal} = mapping(data);
  const keys = pageKeys(data);
  for (const [source,{target}] of redirects) {
    const original = internal(source);
    if (used.has(original) || keys.has(original) ||
        /^\/(admin|api|countries|growth-review|images|fonts|opengraph-image)(\/|$)/.test(original) ||
        /^\/services\/delhi(\/|$)/.test(original))
      return "This source is already a page, folder or reserved redirect. Choose an unused old path.";
    if (!keys.has(target)) return "Choose an existing page as the destination. Redirect chains are not allowed.";
  }
}

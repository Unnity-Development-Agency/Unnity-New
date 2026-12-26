export const slugify = value => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function buildMarkets(countries, additions) {
  const base = [{ slug: "india", name: "India", cities: ["Delhi", "Noida", "Gurugram", "Faridabad", "Lucknow"] }, ...countries];
  return base.map(m => ({ ...m, cities: [...m.cities, ...(additions[m.slug]?.cities || [])] }))
    .concat(Object.values(additions).filter(m => !base.some(b => b.slug === m.slug)));
}

// Service leaves share one identity across every market.
export function routeMap(routes, countries = []) {
  const reverse = new Map();
  for (const [key, entry] of Object.entries(routes)) {
    const parent = key.slice(0, key.lastIndexOf("/") + 1);
    for (const slug of [...entry.history, entry.slug]) reverse.set(parent + slug, key.split("/").pop());
  }
  function convert(path, inbound) {
    const parts = path.split("/");
    let prefix = "";
    return parts.map((part, i) => {
      if (!i) return "";
      let key = prefix + "/" + part;
      if (prefix.startsWith("/services/") && i === parts.length - 1 &&
          (i === 4 || (i === 3 && !countries.includes(prefix.split("/")[2])))) key = "/services/" + part;
      const next = inbound ? reverse.get(key) : routes[key]?.slug;
      prefix += "/" + (inbound ? next || part : part);
      return next || part;
    }).join("/");
  }
  return { internal: path => convert(path, true), publicPath: path => convert(path, false) };
}

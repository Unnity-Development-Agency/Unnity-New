export function templateKeys(path, slug) {
  if (path.startsWith("/industry/")) return { shared: "/industry/@shared", page: path };
  if (!slug) return { shared: "/services/@directory", page: path };
  if (slug === "ai-generated-videos") return { shared: "/services/@films", page: path };
  return { shared: "/services/@shared", service: "/services/@service/" + slug, page: path };
}

export function interpolate(value, variables) {
  return value.replace(/{{\s*(industry|service|city|country|slug|area)\s*}}/g, (_, key) => variables[key]);
}

export function resolveCopy(pages, path, variables, scope = "page") {
  const keys = templateKeys(path, variables.sourceSlug);
  const result = {};
  for (const [level, key] of Object.entries(keys)) {
    for (const [field, text] of Object.entries(pages?.[key] || {})) {
      result[field] = interpolate(text, variables);
    }
    if (level === scope) break;
  }
  return result;
}

export function variablesFor(sourceSlug, service, city, country, publicPath) {
  return {
    sourceSlug, service: service || "Services", city: city || "Delhi",
    area: city || "Delhi NCR", country: country || "India",
    slug: publicPath.split("/").pop(),
  };
}

export function editablePattern(value, vars) {
  if (vars.industry) return value.replaceAll(vars.industry, "{{industry}}");
  const substitutions = [[vars.service,"service"],[vars.area,"area"],[vars.city,"city"],[vars.country,"country"]];
  let result = value;
  for (const [text,key] of substitutions) {
    if (text && text !== "Services" && !(key === "area" && vars.area === vars.city)) result = result.replaceAll(text,"{{"+key+"}}");
  }
  return result;
}

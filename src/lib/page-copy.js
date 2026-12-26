import { resolveCopy, variablesFor } from "./service-template.mjs";
import { countryLabel, countryBySlug, cityPath } from "../app/components/services/locations";
import snapshot from "./published.json";
import { originalPath } from "../app/components/services/locations";

export function pageCopy(city, slug, country, name) {
  const vars = variablesFor(slug, name, city, countryLabel(countryBySlug(country)), cityPath(city,slug,country));
  return resolveCopy(snapshot.pages, originalPath(city, slug, country), vars);
}

export function replacePairs(items, copy, prefix) {
  return items.map(([title, text, ...rest], i) => [
    copy[prefix + i + "Title"] || title, copy[prefix + i + "Text"] || text, ...rest,
  ]);
}

export function withPageCopy(source) {
  const copy = pageCopy(source.city, source.slug, source.country, source.name);
  return {
    ...source, copy,
    intro: copy.intro || source.intro,
    solutionsIntro: copy.solutionsIntro || source.solutionsIntro || source.intro,
    signals: source.signals.map((s,i) => copy["signal" + i] || s),
    solutions: replacePairs(source.solutions, copy, "solution"),
    capabilities: replacePairs(source.capabilities, copy, "scope"),
    process: replacePairs(source.process, copy, "step"),
    faqs: replacePairs(source.faqs, copy, "faq"),
  };
}

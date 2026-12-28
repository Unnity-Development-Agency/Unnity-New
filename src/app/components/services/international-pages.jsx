import { localFaqs } from "./localize.mjs";
import { notFound } from "next/navigation";
import { countryBySlug, countryCity, countryLabel } from "./locations";
import { services } from "../../Services/[city]/services";
import catalogue from "./service-catalogue.json";
import { localize } from "./service-seo";
import { marketService } from "./market-plan.mjs";

export function resolveLocation(params) {
  const country = countryBySlug(params.country);
  const city = countryCity(country, params.city);
  if (!country || !city) notFound();
  return { country, city };
}

export function resolveInternationalService(params) {
  const { country, city } = resolveLocation(params);
  const countryName = countryLabel(country);
  const source = services.find(service => service.slug === params.slug) || (params.slug === "ai-generated-videos" ? catalogue.find(service => service.slug === params.slug) : null);
  if (!source) notFound();
  const service = marketService(localize(source, city), city, country.slug, countryName);
  if (service.faqs) localFaqs(service, city, countryName);
  return service;
}

import { notFound } from "next/navigation";
import { countryBySlug, countryCity, countryLabel } from "./locations";
import { services } from "../../Services/[city]/services";
import catalogue from "./service-catalogue.json";
import { localize } from "./service-seo";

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
  const service = { ...localize(source, city), city, country: country.slug, countryName };
  service.seoTitle = `${source.name} in ${city}, ${countryName}`;
  service.description = `${source.name} for businesses in ${city}, ${countryName}. ${source.description || source.summary}`.replaceAll("Delhi NCR", city);
  if (service.faqs) {
    service.faqs = service.faqs.filter(([question, answer]) => !/Delhi|Noida|Gurugram|Faridabad|Ghaziabad/.test(question + answer));
    service.faqs.push([`How do you work with businesses in ${city}?`, `Our New Delhi team coordinates remotely with businesses in ${city}, ${countryName}. We agree the scope, time-zone overlap, access requirements and review schedule before work begins.`]);
  }
  return service;
}

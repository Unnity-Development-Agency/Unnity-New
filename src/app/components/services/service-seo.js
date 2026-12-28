import { managed } from "@/lib/seo";
import { originalPath } from "./locations";
import { cityPath, countryLabel } from "./locations";
import { site } from "../../site";
import { marketReady } from "./market-plan.mjs";

export { serviceAreas } from "./areas.mjs";
export function parentHref(service) {
  return cityPath(service.city, service.parent.toLowerCase().replace(/[^a-z0-9]+/g, "-"), service.country);
}

export function directoryMetadata(city = "Delhi", country) {
  const countryName = countryLabel(country);
  const area = country ? city + ", " + countryName : city === "Delhi" ? "Delhi NCR" : city;
  return serviceMetadata({
    city,
    country: country?.slug,
    seoTitle: "Digital Marketing & Web Development in " + area,
    description: "Explore SEO, GEO, paid advertising, brand strategy, social media, website and app development, audits and maintenance for businesses in " + area + ".",
  });
}

export function serviceMetadata(service) {
  return managed(originalPath(service.city, service.slug, service.country), {
    title: service.seoTitle,
    robots: { index: marketReady(service.city || "Delhi", service.slug, service.country), follow: true },
    description: service.description,
    ...(site.url
      ? { alternates: { canonical: cityPath(service.city, service.slug, service.country) } }
      : {}),
    openGraph: {
      title: `${service.seoTitle} | ${site.name}`,
      description: service.description,
      type: "website",
      ...(site.url ? { url: `${site.url}${cityPath(service.city, service.slug, service.country)}` } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.description,
    },
  });
}

export { localize } from "./localize.mjs";

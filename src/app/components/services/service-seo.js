import { cityPath } from "./cities";
import { site } from "../../site";

export const serviceAreas = [
  "Delhi",
  "Noida",
  "Gurugram",
  "Greater Noida",
  "Ghaziabad",
  "Faridabad",
];

export function parentHref(service) {
  return cityPath(service.city, service.parent === "App Development" ? "app-development" : "website-development");
}

export function serviceMetadata(service) {
  return {
    title: service.seoTitle,
    description: service.description,
    ...(site.url
      ? { alternates: { canonical: cityPath(service.city, service.slug) } }
      : {}),
    openGraph: {
      title: `${service.seoTitle} | ${site.name}`,
      description: service.description,
      type: "website",
      ...(site.url ? { url: `${site.url}${cityPath(service.city, service.slug)}` } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.description,
    },
  };
}

export function serviceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.name,
        description: service.description,
        serviceType: service.name,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.name,
          itemListElement: service.capabilities.map(([name, description]) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, description },
          })),
        },
        areaServed: (service.city ? [service.city] : serviceAreas).map((name) => ({ "@type": "City", name })),
        provider: {
          "@type": "Organization",
          name: site.name,
          ...(site.url ? { url: site.url } : {}),
        },
        ...(site.url ? { url: `${site.url}${cityPath(service.city, service.slug)}` } : {}),
      },
      ...(site.url
        ? [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: site.url,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Services in " + (service.city || "Delhi"),
                  item: `${site.url}${cityPath(service.city)}`,
                },
                ...(service.parent
                  ? [
                      {
                        "@type": "ListItem",
                        position: 3,
                        name: service.parent,
                        item: `${site.url}${parentHref(service)}`,
                      },
                    ]
                  : []),
                {
                  "@type": "ListItem",
                  position: service.parent ? 4 : 3,
                  name: service.name,
                  item: `${site.url}${cityPath(service.city, service.slug)}`,
                },
              ],
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}
export function localize(value, city) {
  if (!city) return value;
  if (Array.isArray(value)) return value.map(item => localize(item, city));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, city)]));
  }
  if (typeof value !== "string") return value;
  return value.replace("Delhi NCR, including Gurugram, Noida and Faridabad", city)
    .replace("every Delhi NCR city", "each area of " + city)
    .replaceAll("Delhi NCR", city)
    .replace("a clinic in Noida", "a clinic in " + city)
    .replace("enquiries from Gurugram", "enquiries beyond its catchment");
}

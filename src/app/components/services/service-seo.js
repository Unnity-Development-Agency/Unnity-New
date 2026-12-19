import { site } from "../../site";

export const serviceAreas = ["Delhi", "Noida", "Gurugram", "Greater Noida", "Ghaziabad", "Faridabad"];

export function parentHref(service) {
  return service.parent === "App Development" ? "/Services/app-development" : "/Services/website-development";
}

export function serviceMetadata(service) {
  return {
    title: service.seoTitle,
    description: service.description,
    ...(site.url ? { alternates: { canonical: `/Services/${service.slug}` } } : {}),
    openGraph: { title: `${service.seoTitle} | ${site.name}`, description: service.description, type: "website", ...(site.url ? { url: `${site.url}/Services/${service.slug}` } : {}) },
    twitter: { card: "summary_large_image", title: service.seoTitle, description: service.description },
  };
}

export function serviceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: service.name, description: service.description, serviceType: service.name, hasOfferCatalog: {
        "@type": "OfferCatalog", name: service.name,
        itemListElement: service.capabilities.map(([name, description]) => ({
          "@type": "Offer", itemOffered: { "@type": "Service", name, description },
        })),
      }, areaServed: serviceAreas.map(name => ({ "@type": "City", name })), provider: { "@type": "Organization", name: site.name, ...(site.url ? { url: site.url } : {}) }, ...(site.url ? { url: `${site.url}/Services/${service.slug}` } : {}) },
      ...(site.url ? [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site.url }, { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/Services` }, ...(service.parent ? [{ "@type": "ListItem", position: 3, name: service.parent, item: `${site.url}${parentHref(service)}` }] : []), { "@type": "ListItem", position: service.parent ? 4 : 3, name: service.name, item: `${site.url}/Services/${service.slug}` }] }] : []),
      { "@type": "FAQPage", mainEntity: service.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    ],
  };
}

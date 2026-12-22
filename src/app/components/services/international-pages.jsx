import { notFound } from "next/navigation";
import Link from "next/link";
import { countryBySlug, countryCity, cityPath } from "./locations";
import { services } from "../../Services/[city]/services";
import catalogue from "./service-catalogue.json";
import { localize } from "./service-seo";
import { site } from "../../site";
import Footer from "../Footer";
import "./service-system.css";
import "./service-glass.css";

export function resolveLocation(params) {
  const country = countryBySlug(params.country);
  const city = countryCity(country, params.city);
  if (!country || !city) notFound();
  return { country, city };
}

export function locationMetadata({ country, city }) {
  return {
    title: `Digital Marketing & Development Services in ${city}, ${country.name}`,
    description: `Explore advertising, creative, website and app services for businesses in ${city}, ${country.name}. Work remotely with our New Delhi team.`,
    alternates: { canonical: cityPath(city, "", country.slug) },
  };
}

export function resolveInternationalService(params) {
  const { country, city } = resolveLocation(params);
  const source = services.find(service => service.slug === params.slug) || (params.slug === "ai-generated-videos" ? catalogue.find(service => service.slug === params.slug) : null);
  if (!source) notFound();
  const service = { ...localize(source, city), city, country: country.slug, countryName: country.name };
  service.seoTitle = `${source.name} in ${city}, ${country.name}`;
  service.description = `${source.name} for businesses in ${city}, ${country.name}. ${source.description || source.summary}`.replaceAll("Delhi NCR", city);
  if (service.faqs) {
    service.faqs = service.faqs.filter(([question, answer]) => !/Delhi|Noida|Gurugram|Faridabad|Ghaziabad/.test(question + answer));
    service.faqs.push([`How do you work with businesses in ${city}?`, `Our New Delhi team coordinates remotely with businesses in ${city}, ${country.name}. We agree the scope, time-zone overlap, access requirements and review schedule before work begins.`]);
  }
  return service;
}

export function LocationDirectory({ location: { country, city } }) {
  const path = cityPath(city, "", country.slug);
  return <><main className="svc-page" id="main-content" tabIndex={-1}>
    <section className="svc-section"><div className="svc-container">
      <nav className="svc-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{country.name}</span><span>/</span><span>{city}</span></nav>
      <p className="svc-eyebrow">{country.name} / {city}</p><h1>Services for businesses in {city}</h1>
      <p>Explore advertising, creative, website and app services. Our New Delhi team works remotely with your business; scope, delivery and meeting times are agreed before the project starts.</p>
      <div className="svc-directory-links">{country.cities.map(place => <Link key={place} href={cityPath(place, "", country.slug)} aria-current={place === city ? "page" : undefined}>{place}</Link>)}</div>
    </div></section>
    <section className="svc-section" id="directory"><div className="svc-container"><h2>Choose a service</h2><div className="svc-scope-grid">{catalogue.map(service => <Link className="svc-text-link" key={service.slug} href={cityPath(city, service.slug, country.slug)}>{service.name}</Link>)}</div></div></section>
    {site.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: `Services in ${city}, ${country.name}`, url: site.url + path }).replace(/</g, "\\u003c") }} />}
  </main><Footer city={city} country={country.slug} /></>;
}

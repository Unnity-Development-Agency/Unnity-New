import { cityPath, countryLabel } from "../components/services/locations";
import { localIntro } from "../components/services/LocalBrief";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "../components/Footer";
import ServiceDirectory from "../components/services/ServiceDirectory";
import { ServiceCTA } from "../components/services/ServiceSections";
import catalogue from "../components/services/service-catalogue.json";
import { site } from "../site";
import "../components/services/service-system.css";
import "../components/services/service-glass.css";

import { directoryGroups } from "../components/services/directory-groups";

export default function DirectoryPage({ city = "Delhi", country }) {
  const countryName = countryLabel(country);
  const location = country ? city + ", " + countryName : city;
  const servicePath = slug => cityPath(city, slug, country?.slug);
  const projectBrief = country
    ? "Explore marketing, design and development services for businesses in " + location + ". Our New Delhi team works remotely with you to plan campaigns, build your website and review results in your time zone."
    : localIntro(city);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Unnity Media services in " + location,
    numberOfItems: catalogue.length,
    itemListElement: directoryGroups.flatMap(group => catalogue.filter(item => item.category === group.title)).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name + " in " + location,
      ...(site.url ? { url: site.url + servicePath(item.slug) } : {}),
    })),
  };
  return <><main className="svc-page" id="main-content" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <ServiceDirectory city={city} country={country?.slug} location={location}>
        <p className="svc-eyebrow">Unnity Media / {countryName || "India"}</p>
        <h1>Digital marketing &amp; web development <span>in&nbsp;{city}.</span></h1>
        <p className="svc-lead">
          We build websites and mobile apps, manage paid campaigns and help businesses
          improve their <Link href={servicePath("seo-optimization")}>SEO</Link> and{" "}
          <Link href={servicePath("geo-ai-search-visibility-audit")}>visibility in AI search</Link>.
        </p>
    </ServiceDirectory>
    <section className="svc-section svc-dark"><div className="svc-container svc-editorial"><header><p className="svc-eyebrow">PROJECT PLANNING</p><h2>Planning a project in {city}</h2></header><div><p className="svc-large-copy">{projectBrief}</p><p className="svc-muted">Tell us who you want to reach, what you already have and how you measure success.</p><div className="svc-directory-links"><Link className="svc-text-link" href={servicePath("website-development")}>Build a better website <ArrowUpRight size={17} /></Link><Link className="svc-text-link" href={servicePath("social-performance-combo")}>Connect content and campaigns <ArrowUpRight size={17} /></Link><Link className="svc-text-link" href={servicePath("ai-generated-videos")}>Explore AI films <ArrowUpRight size={17} /></Link></div></div></div></section>
    <ServiceCTA city={city} country={country?.slug} />
  </main><Footer city={city} country={country?.slug} /></>;
}

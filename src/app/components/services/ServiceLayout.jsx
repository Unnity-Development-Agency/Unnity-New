import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Footer from "../Footer";
import ServiceLetterHero from "./ServiceLetterHero";
import ServiceTechnology from "./ServiceTechnology";
import ServiceMotion from "./ServiceMotion";
import ServiceCapabilities from "./ServiceCapabilities";
import { ServiceSolutions, ServiceProcess, ServiceFAQ, ServiceCTA, ServiceReasons } from "./ServiceSections";
import { serviceSchema } from "./service-seo";
import catalogue from "./service-catalogue.json";
import "./service-system.css";

export default function ServiceLayout({ service, serviceLinks }) {
  const social = /social|meta-ads|influencer|snapchat|linkedin/.test(service.slug);
  const web = /development/.test(service.slug);
  const adsLogos = {
    "google-ads": ["googleads", "google", "youtube", "googleanalytics", "googlesearchconsole"],
    "meta-ads": ["meta", "facebook", "instagram", "whatsapp", "messenger"],
  };
  const logos = adsLogos[service.slug] || [...new Set([
    ...(service.slug === "website-development" ? ["nextjs", "react", "express", "javascript", "firebase", "mongodb", "openai", "tailwindcss"] : []),
    ...(social ? ["instagram", "facebook", "linkedin", "snapchat", "pinterest"] : []),
    ...service.tools.map(tool => tool.logo).filter(logo => logo && !(social && logo === "figma")),
    ...(web ? ["nextjs", "react", "express", "javascript", "firebase", "mongodb", "openai", "tailwindcss"] : []),
  ])].slice(0, 8);
  const related = service.related.map(slug => catalogue.find(item => item.slug === slug)).filter(Boolean);
  return <><main id="main-content" tabIndex={-1} className="svc-page" data-scene="letter">
    <ServiceMotion />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(service)).replace(/</g, "\\u003c") }} />
    <section className="svc-hero svc-hero-letter svc-hero-studio">
      <ServiceLetterHero initial={service.heroVisual.initial} revealText={service.slug === "social-media-marketing" ? "SOCIAL MEDIA" : service.name.toUpperCase()} logos={logos} />
      <div className="svc-container svc-hero-content"><nav className="svc-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/Services">Services</Link><span>/</span>{service.parent && <><Link href="/Services/website-development">Website Development</Link><span>/</span></>}<span aria-current="page">{service.name}</span></nav>
      <div className="svc-hero-grid"><div className="svc-hero-copy"><p className="svc-eyebrow">{service.name} · DELHI NCR</p><h1>{service.headline}<br /><span>{service.accent}</span></h1><p className="svc-lead">{service.intro}</p><div className="svc-actions"><a className="primary-cta" href="#service-enquiry">{service.cta}<ArrowUpRight size={18} aria-hidden="true" /></a><a className="svc-text-link" href="#capabilities">Explore the scope <ArrowDown size={17} aria-hidden="true" /></a></div></div></div>
      <div className="svc-hero-notes">{service.signals.map(signal => <span key={signal}>{signal}</span>)}</div></div>
    </section>
    <section className="svc-section svc-overview"><div className="svc-container"><header className="svc-section-top"><p className="svc-eyebrow">THE OPPORTUNITY</p><h2>{service.overviewHeading}</h2></header><div className="svc-overview-copy"><p className="svc-large-copy">{service.overview}</p><p className="svc-muted">{service.fit}</p></div></div></section>
    {serviceLinks}
    <ServiceCapabilities service={service} /><ServiceTechnology tools={service.tools} /><ServiceSolutions service={service} /><ServiceProcess service={service} />
    <ServiceReasons service={service} /><ServiceFAQ service={service} />
    <section className="svc-section svc-related"><div className="svc-container"><header className="svc-section-top"><p className="svc-eyebrow">CONNECTED EXPERTISE</p><h2>Make the next piece fit.</h2></header><div className="svc-related-list">{related.map(item => <Link href={item.href} key={item.slug}><span><small>{item.category}</small><h3>{item.name}</h3><p>{item.summary}</p></span><ArrowUpRight size={22} aria-hidden="true" /></Link>)}</div></div></section>
    <ServiceCTA name={service.name} slug={service.slug} />
  </main><Footer /></>;
}

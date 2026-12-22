import { cityPath } from "./cities";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ServiceLetterHero from "./ServiceLetterHero";
import LocalBrief from "./LocalBrief";
import ServiceLinks from "./WebsiteServiceLinks";
import Footer from "../Footer";
import { ServiceSolutions, ServiceProcess, ServiceFAQ, ServiceCTA, ServiceReasons } from "./ServiceSections";
import { parentHref, serviceSchema } from "./service-seo";
import "./service-system.css";
import "./service-glass.css";

// Shared specialist sections go here. Individual routes can append their own sections as children.
function SpecialistSections({ children }) {
  return children;
}

export default function ServiceLayout({ service, children }) {
  const logos = [...new Set(service.tools.map(tool => tool.logo === "chatgpt" ? "openai" : tool.logo).filter(Boolean))];
  return <><main id="main-content" tabIndex={-1} className="svc-page" data-scene="letter">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(service)).replace(/</g, "\\u003c") }} />
    <section className="svc-hero svc-hero-letter svc-hero-studio">
      <ServiceLetterHero initial={service.heroVisual.initial} revealText={service.slug === "social-media-marketing" ? "SOCIAL MEDIA" : service.name.toUpperCase()} logos={logos} />
      <div className="svc-container svc-hero-content"><nav className="svc-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={cityPath(service.city, "", service.country)}>Services in {service.city || "Delhi"}</Link><span>/</span>{service.parent && <><Link href={parentHref(service)}>{service.parent}</Link><span>/</span></>}<span aria-current="page">{service.name}</span></nav>
      <div className="svc-hero-grid"><div className="svc-hero-copy"><p className="svc-eyebrow">Unnity Media</p><h1>{service.name}{" "}<br /><span>in {service.city || "Delhi NCR"}</span></h1><p className="svc-lead">{service.intro}</p><div className="svc-actions"><a className="primary-cta" href="#service-enquiry">{service.cta}<ArrowUpRight size={18} aria-hidden="true" /></a><a className="svc-text-link" href="#solutions">See what&rsquo;s included <ArrowDown size={17} aria-hidden="true" /></a></div></div></div>
      <div className="svc-hero-notes">{service.signals.map(signal => <span key={signal}>{signal}</span>)}</div></div>
    </section>
    <ServiceSolutions service={service} />
    <ServiceLinks service={service} />
    <ServiceReasons service={service} />
    {service.parent && <SpecialistSections service={service}>{children}</SpecialistSections>}
    <ServiceProcess service={service} />
    <LocalBrief city={service.city} service={service} />
    <ServiceFAQ service={service} />
    <ServiceCTA country={service.country} city={service.city} name={service.name} slug={service.slug} />
  </main><Footer country={service.country} city={service.city} /></>;
}

import { serviceText } from "./ServiceText";
import { searchMetadata } from "./search-copy.mjs";
import ServiceTheme, { ServiceMark } from "./ServiceTheme";
import { heroTheme } from "./hero-theme";
import { footerNavigation } from "./market-links.mjs";
import { localService } from "./market-content.mjs";
import PageSchema from "@/app/components/PageSchema";
import { withPageCopy } from "@/lib/page-copy";
import { cityPath } from "./cities";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ServiceEarth from "./ServiceEarth";
import ServiceLinks from "./WebsiteServiceLinks";
import Footer from "../Footer";
import { ServiceSolutions, ServiceProcess, ServiceFAQ, ServiceCTA, ServiceReasons } from "./ServiceSections";
import { parentHref } from "./service-seo";
import "./service-system.css";
import "./service-glass.css";

// Shared specialist sections go here. Individual routes can append their own sections as children.
function SpecialistSections({ children }) {
  return children;
}

export default function ServiceLayout({ service: source, children }) {
  const service = withPageCopy(localService(source));
  const theme = heroTheme(service);
  const { copy } = service;
  return <><main id="main-content" tabIndex={-1} className="svc-page service-themed" style={theme.style} data-palette={theme.family} data-scene="letter">
    <ServiceTheme theme={theme} />
    <section className="svc-hero svc-geo svc-hero-letter svc-hero-studio">
      <div className="svc-container svc-hero-content"><nav className="svc-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={cityPath(service.city, "", service.country)}>{copy.breadcrumb || "Services in " + (service.city || "Delhi")}</Link><span>/</span>{service.parent && <><Link href={parentHref(service)}>{service.parent}</Link><span>/</span></>}<span aria-current="page">{copy.breadcrumbName || service.name}</span></nav>
      <div className="svc-hero-grid"><div className="svc-hero-copy"><p className="svc-eyebrow">
        <ServiceMark mark={theme.mark} />
        {copy.eyebrow || "Unnity"}</p><h1>{copy.title || searchMetadata(service)?.heading || service.name}{" "}<br /><span>{copy.accent || service.marketHeading || (service.city ? "for " + service.city : "in Delhi NCR")}</span></h1><p className="svc-lead">{serviceText(service.intro, service)}</p><div className="svc-actions"><a className="primary-cta" href="#service-enquiry">{copy.primary || service.cta}<ArrowUpRight size={18} aria-hidden="true" /></a><a className="svc-text-link" href="#solutions">{copy.secondary || "See what’s included"} <ArrowDown size={17} aria-hidden="true" /></a></div></div><ServiceEarth logos={theme.logos} city={service.city} country={service.country} /></div>
      <div className="svc-hero-notes">{service.signals.map(signal => <span key={signal}>{signal}</span>)}</div></div>
    </section>
    <ServiceSolutions service={service} />
    <ServiceLinks service={service} />
    <ServiceReasons service={service} />
    {service.parent && <SpecialistSections service={service}>{children}</SpecialistSections>}
    <ServiceProcess service={service} />
    <ServiceFAQ service={service} />
    <PageSchema service={source} city={service.city} country={service.country} slug={service.slug} />
    <ServiceCTA copy={copy} country={service.country} city={service.city} name={service.name} slug={service.slug} />
  </main><Footer serviceNavigation={footerNavigation(service.slug, service.city, service.country)} country={service.country} city={service.city} /></>;
}

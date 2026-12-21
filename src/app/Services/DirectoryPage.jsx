import { cityPath } from "../components/services/cities";
import { localIntro } from "../components/services/LocalBrief";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import Footer from "../components/Footer";
import ServiceDirectory from "../components/services/ServiceDirectory";
import { ServiceCTA } from "../components/services/ServiceSections";
import catalogue from "../components/services/service-catalogue.json";
import { site } from "../site";
import "../components/services/service-system.css";
import "../components/services/service-glass.css";

const pathways = [
  ["01", "Strategy & Brand", "Give your brand a clear point of view.", "strategy-brand"],
  ["02", "Performance Marketing", "Turn intent and attention into action.", "performance-marketing"],
  ["03", "Social", "Build a presence people want to follow.", "social"],
  ["04", "Web & App Development", "Create experiences that work beautifully.", "web-apps"],
];
export default function ServicesPage({ city = "Delhi" }) {
  const schema = { "@context": "https://schema.org", "@type": "ItemList", name: "Unnity Media services in " + city, numberOfItems: catalogue.length, itemListElement: catalogue.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, ...(site.url ? { url: `${site.url}${cityPath(city, item.slug)}` } : {}) })) };
  return <><main className="svc-page" id="main-content" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="svc-directory-hero"><div className="svc-container"><p className="svc-eyebrow">UNNITY MEDIA / OUR SERVICES / {city}</p><h1>Digital marketing & development{" "}<br /><span>in {city}.</span></h1><p className="svc-lead">{localIntro(city)}</p><div className="svc-actions"><a href="#directory" className="primary-cta">Explore our services <ArrowDown size={18} aria-hidden="true" /></a><a href="#service-enquiry" className="svc-text-link">Find your starting point <ArrowUpRight size={18} aria-hidden="true" /></a></div><div className="svc-paths">{pathways.map(([number, title, text, id]) => <a href={`#${id}`} key={id}><span>{number} / EXPLORE</span><ArrowUpRight size={19} aria-hidden="true" /><h2>{title}</h2><p>{text}</p></a>)}</div></div></section>
    <ServiceDirectory city={city} />
    <section className="svc-section svc-dark"><div className="svc-container svc-editorial"><header><p className="svc-eyebrow">BETTER TOGETHER</p><h2>The strongest work{" "}<br />connects the pieces.</h2></header><div><p className="svc-large-copy">Your brand, website and campaigns share the same customer. Their experience should feel connected, too.</p><p className="svc-muted">Start with one priority. Bring in the right expertise as the work grows, with a clear role for each service.</p><div className="svc-directory-links"><Link className="svc-text-link" href={cityPath(city, "website-development")}>Build a better website <ArrowUpRight size={17} /></Link><Link className="svc-text-link" href={cityPath(city, "social-performance-combo")}>Connect content and campaigns <ArrowUpRight size={17} /></Link><Link className="svc-text-link" href={cityPath(city, "ai-generated-videos")}>Explore AI films <ArrowUpRight size={17} /></Link></div></div></div></section>
    <ServiceCTA city={city} />
  </main><Footer city={city} /></>;
}

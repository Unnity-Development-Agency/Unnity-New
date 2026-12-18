import CardLogo from "../CardLogo";
import { ArrowUpRight } from "lucide-react";
import HoverCard from "../HoverCard";
import catalogue from "./service-catalogue.json";

export default function ServiceLinks({ service, website }) {
  const links = website
    ? catalogue.filter(item => (item.parent === "Website Development" || item.slug === "website-development") && item.slug !== service.slug)
    : service.related.map(slug => catalogue.find(item => item.slug === slug)).filter(Boolean);
  return (
    <section id="capabilities" className="svc-section svc-specialisms" aria-labelledby="specialisms-title">
      <div className="svc-container">
        <header className="svc-section-top">
          <p className="svc-eyebrow">{website ? "Web design & development" : service.category} · Delhi NCR</p>
          <h2 id="specialisms-title">{website ? "Website Development Services" : "Related Services"}</h2>
        </header>
        <div className="svc-scope-grid">
          {links.map((item, index) => {
            return (
              <HoverCard href={item.href} key={item.slug} service={item.slug} ariaLabel={item.name}>
                <div className="svc-scope-top" aria-hidden="true">
                  <span className="expertise-icon"><CardLogo service={item.slug} /></span>
                  <span className="expertise-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <span className="expertise-card-link">Explore service <ArrowUpRight size={18} aria-hidden="true" /></span>
              </HoverCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

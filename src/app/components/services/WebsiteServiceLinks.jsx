import CardLogo from "../CardLogo";
import { ArrowUpRight } from "lucide-react";
import HoverCard from "../HoverCard";

export default function ServiceLinks({ service }) {
  return (
    <section id="capabilities" className="svc-section svc-specialisms" aria-labelledby="specialisms-title">
      <div className="svc-container">
        <header className="svc-section-top">
          <p className="svc-eyebrow">{service.copy?.scopeLabel || service.name + " · " + (service.city || "Delhi NCR")}</p>
          <h2 id="specialisms-title">{service.copy?.scopeTitle || "What’s included in " + service.name}</h2>
        </header>
        <div className="svc-scope-grid">
          {service.capabilities.map(([name, summary, brand], index) => {
            const subject = encodeURIComponent(`${service.name} in ${service.city || "Delhi"} enquiry: ${name}`);
            return (
              <ServiceCard key={name} name={name} summary={summary} brand={brand} index={index}
                href={`mailto:sayam@unnity.in?subject=${subject}`}
                ariaLabel={`Enquire about ${name} by email`} action={service.copy?.scopeAction || "Enquire by email"} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ name, summary, brand, index, href, ariaLabel, action }) {
  return (
    <HoverCard brand={brand} index={index}
      href={href}
      ariaLabel={ariaLabel}>
      <div className="svc-scope-top" aria-hidden="true">
        <span className="expertise-icon"><CardLogo brand={brand} size={34} /></span>
        <span className="expertise-number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>{name}</h3>
      <p>{summary}</p>
      <span className="expertise-card-link">{action} <ArrowUpRight size={18} aria-hidden="true" /></span>
    </HoverCard>
  );
}

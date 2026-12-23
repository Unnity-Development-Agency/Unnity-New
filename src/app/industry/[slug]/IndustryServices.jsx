import { ServiceCard } from "../../components/services/WebsiteServiceLinks";
import ServiceSweep from "../../components/services/ServiceSweep";
import { serviceLogos } from "../../components/cardTheme";
import "../../components/services/service-system.css";
import "../../components/services/service-glass.css";

const cards = [
  {
    name: "Performance Marketing",
    summary: "Run Google and Meta ads, track enquiries and sales, and adjust spend based on the cost of each result.",
    slug: "google-ads",
    brand: serviceLogos["google-ads"],
  },
  {
    name: "Website & App Development",
    summary: "Build responsive websites and mobile apps that make it easy to browse, book, enquire or buy.",
    slug: "website-development",
    brand: serviceLogos["app-development"],
  },
  {
    name: "SEO & GEO Optimization",
    summary: "Improve technical SEO and structure your content so search engines and AI assistants can understand your services.",
    slug: "seo-optimization",
    brand: serviceLogos["seo-optimization"],
  },
  {
    name: "Social Media Marketing",
    summary: "Plan posts, short videos and creator collaborations around the questions your customers ask.",
    slug: "social-media-marketing",
    brand: serviceLogos["social-media-marketing"],
  },
  {
    name: "Brand Strategy",
    summary: "Define who you serve, what sets you apart and how your brand should look and sound across channels.",
    slug: "brand-consultation",
    brand: serviceLogos["brand-consultation"],
  },
  {
    name: "Website Audit & Maintenance",
    summary: "Check speed, security and broken links, keep your site updated and review local listings with GMB audits.",
    slug: "website-audit",
    brand: serviceLogos["google-my-business-audit"],
  },
];

export default function IndustryServices({ title, audience }) {
  return (
    <div className="svc-page" data-scene="letter">
      <section className="svc-section svc-specialisms industry-services" aria-labelledby="industry-services-title">
        <ServiceSweep />
        <div className="svc-container">
          <header className="svc-section-top">
            <h2 id="industry-services-title">Marketing Services for {title}</h2>
            <p>Help customers find {audience} in local Google searches and AI answers.</p>
          </header>
          <div className="svc-scope-grid">
            {cards.map((card, index) => (
              <ServiceCard key={card.name} {...card} index={index}
                href={`/services/${card.slug}`} action="Explore service"
                ariaLabel={`Explore ${card.name}`} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

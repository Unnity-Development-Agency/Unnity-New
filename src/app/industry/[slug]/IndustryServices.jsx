import { publicPath } from "@/lib/routes";
import { ServiceCard } from "../../components/services/WebsiteServiceLinks";
import ServiceSweep from "../../components/services/ServiceSweep";
import { serviceLogos } from "../../components/cardTheme";
import "../../components/services/service-system.css";
import "../../components/services/service-glass.css";

export default function IndustryServices({ cards, copy }) {
  return (
    <div className="svc-page" data-scene="letter">
      <section className="svc-section svc-specialisms industry-services" aria-labelledby="industry-services-title">
        <ServiceSweep />
        <div className="svc-container">
          <header className="svc-section-top">
            <h2 id="industry-services-title">{copy.servicesHeading}</h2>
            <p>{copy.servicesBody}</p>
          </header>
          <div className="svc-scope-grid">
            {cards.map((card, index) => (
              <ServiceCard key={card.slug} {...card} brand={serviceLogos[card.logo]} index={index}
                href={publicPath(`/services/${card.slug}`)} action={copy.cardAction}
                ariaLabel={`Explore ${card.name}`} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

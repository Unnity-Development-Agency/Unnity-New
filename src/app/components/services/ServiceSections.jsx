import { cityPath } from "./cities";
import SolutionPreview from "./SolutionPreview";
import ServicePresentation from "./ServicePresentation";
import SolutionShowcase from "./SolutionShowcase";
import ServiceStrengths from "./ServiceStrengths";
import TechnologyStack from "./TechnologyStack";
import strengths from "./service-strengths.json";
import Link from "next/link";
export { default as ServiceProcess } from "./ServiceProcess";
import { ArrowUpRight, Plus } from "lucide-react";
import { localize, serviceAreas } from "./service-seo";

export function ServiceSolutions({ service }) {
  const { photography, solutions, solutionsIntro } = service;
  const defaults = [
    ...new Set([
      photography.secondary,
      photography.primary,
      "/images/services/process-strategy.webp",
      "/images/services/process-performance.webp",
      "/images/services/process-design.webp",
    ]),
  ];
  const items = solutions.map(
    ([title, text, previewType = "project"], index) => {
      const mobile = /^(app|android|ios|react-native)-development$/.test(
        service.slug,
      );
      const customPresentation =
        !mobile && service.slug !== "website-development";
      const type = customPresentation
        ? "presentation"
        : mobile
          ? "mobile"
          : previewType;
      return {
        title,
        text,
        type,
        preview: customPresentation ? (
          <ServicePresentation
            service={service}
            title={title}
            text={text}
            index={index}
          />
        ) : (
          <SolutionPreview
            type={type}
            title={title}
            service={service}
            image={defaults[index % defaults.length]}
          />
        ),
      };
    },
  );
  return (
    <section
      className="svc-section svc-solutions-section"
      id="solutions"
      aria-labelledby="solutions-heading"
    >
      <SolutionShowcase
        name={service.name}
        heading={service.copy?.solutionsTitle}
        label={service.copy?.solutionsLabel}
        menuLabel={service.copy?.solutionsMenu}
        items={items}
        intro={solutionsIntro || service.intro}
      />
    </section>
  );
}

export function ServiceFAQ({ service }) {
  return (
    <section className="svc-section svc-faq">
      <div className="svc-container">
        <header className="svc-section-top">
          <p className="svc-eyebrow">{service.copy?.faqLabel || "FREQUENTLY ASKED QUESTIONS"}</p>
          <h2>{service.copy?.faqTitle || service.name + " FAQs"}</h2>
          <p>
            {service.copy?.faqIntro || "What to know about " + service.name.toLowerCase() + ", project scope and working together."}
          </p>
        </header>
        <div className="svc-faq-centred">
          {service.faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={18} aria-hidden="true" />
              </summary>
              <div className="svc-faq-answer">
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceCTA({
  city,
  country,
  name = "your next project",
  slug = "services",
  copy = {},
}) {
  return (
    <section className="svc-section svc-cta" id="service-enquiry">
      <div className="svc-container svc-cta-band">
        <div>
          <p className="svc-eyebrow">{copy.contactLabel || "LET’S MAKE IT HAPPEN"}</p>
          <h2>
            {copy.contactTitle || (slug === "services"
              ? "Discuss your project"
              : `Discuss your ${name} project`)}
          </h2>
          <p>{copy.contactText || "Share the challenge. We’ll help shape the next step."}</p>
        </div>
        <div className="svc-cta-contact">
          <a
            className="primary-cta"
            href={`mailto:sayam@unnity.in?subject=${encodeURIComponent(`${name} enquiry in ${city || "Delhi"}`)}&body=${encodeURIComponent(`Hi Unnity Media,\n\nI would like to discuss ${name}.\n\nBusiness / website:\nWhat we need:\nTarget date:\nBudget range:\n`)}`}
          >
            {copy.contactButton || "Let’s talk"} <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          {/* <a href="tel:+919910187451">+91 99101 87451</a> */}
          <a
            className="svc-text-link"
            href="https://calendly.com/sayam-unnity/30min"
          >
            {copy.book || "Book a conversation"} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="svc-cta-bottom">
          <p>
            {city
              ? "New Delhi studio · Serving " + city
              : serviceAreas.join(" · ")}
          </p>
          <Link
            href={
              cityPath(city, "", country) +
              (slug === "services" ? "#directory" : "")
            }
          >
            {copy.directoryLink || "All services"} <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ServiceReasons({ service }) {
  const copy = service.copy || {};
  const content = localize(strengths[service.slug], service.city);
  return (
    <>
      <TechnologyStack copy={copy} slug={service.slug} />
      <ServiceStrengths
        city={service.city}
        name={service.name}
        slug={service.slug}
        content={{ ...content, label:copy.whyLabel, note:copy.whyNote, heading:copy.whyTitle, intro:copy.whyIntro || content.intro, points:content.points.map((p,i) => ({...p,title:copy["reason"+i+"Title"] || p.title,copy:copy["reason"+i+"Text"] || p.copy})) }}
      />
    </>
  );
}

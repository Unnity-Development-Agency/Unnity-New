import SolutionPreview from "./SolutionPreview";
import SolutionShowcase from "./SolutionShowcase";
import CardLogo from "../CardLogo";
import HoverCard from "../HoverCard";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { serviceAreas } from "./service-seo";

export function ServiceSolutions({ service }) {
  const { photography, solutions, solutionsIntro } = service;
  const defaults = [...new Set([
    photography.secondary, photography.primary,
    "/images/services/process-strategy.webp", "/images/services/process-performance.webp",
    "/images/services/process-design.webp",
  ])];
  const labels = {
    brand: "Websites", commerce: "Ecommerce", portal: "Portals", phone: "Mobile apps", ai: "AI assistants", flow: "Automation",
    presence: "Brand presence", calendar: "Calendar", reels: "Reels", launch: "Launches", community: "Community", report: "Reporting",
  };
  const items = solutions.map(([title, text, type = "project"], index) => ({
    title, text, type,
    label: labels[type],
    preview: <SolutionPreview type={type} title={title} service={service} index={index} image={defaults[index % defaults.length]} />,
  }));
  return (
    <section className="svc-solutions-section" id="solutions" aria-labelledby="solutions-heading">
      <SolutionShowcase items={items} intro={solutionsIntro || service.intro} />
    </section>
  );
}

export function ServiceProcess({ service }) {
  return <section className="svc-section svc-approach"><div className="svc-container"><header className="svc-section-top"><p className="svc-eyebrow">OUR APPROACH</p><h2>{service.processHeading}</h2><p>Clear decisions at each stage. Space for feedback. A shared understanding of what comes next.</p></header><div className="svc-approach-layout"><div className="svc-photograph"><Image src={service.photography.primary} alt={service.photography.primaryAlt} fill sizes="(max-width: 760px) 100vw, 45vw" /><div className="svc-photo-caption"><span>FROM FIRST CONVERSATION TO FINAL DELIVERY</span><strong>Considered at every step.</strong></div></div><div className="svc-approach-steps">{service.process.map(([title, text], index) => <details key={title} name="service-approach" open={index === 0}><summary><span>0{index + 1}</span><h3>{title}</h3><Plus size={18} aria-hidden="true" /></summary><div><p>{text}</p><span className="svc-step-output">{["A shared brief and agreed priorities", "A direction your team can review", "Work developed against the approved scope", "A delivery with clear next steps"][index]}</span></div></details>)}</div></div></div></section>;
}

export function ServiceFAQ({ service }) {
  return <section className="svc-section svc-faq"><div className="svc-container"><header className="svc-section-top"><p className="svc-eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>Before we begin.</h2><p>What to know about {service.name.toLowerCase()}, project scope and working together.</p></header><div className="svc-faq-centred">{service.faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><div className="svc-faq-answer"><p>{answer}</p></div></details>)}</div></div></section>;
}

export function ServiceCTA({ name = "your next project", slug = "services" }) {
  return <section className="svc-section svc-cta" id="service-enquiry"><div className="svc-container svc-cta-band"><div><p className="svc-eyebrow">LET’S MAKE IT HAPPEN</p><h2>Got a project in mind? <span>Let’s make it work.</span></h2><p>Share the challenge. We’ll help shape the next step.</p></div><div className="svc-cta-contact"><a className="primary-cta" href={`mailto:sayam@unnity.in?subject=${encodeURIComponent(`${name} enquiry`)}&body=${encodeURIComponent(`Hi Unnity Media,\n\nI would like to discuss ${name}.\n\nBusiness / website:\nWhat we need:\nTarget date:\nBudget range:\n`)}`}>Let’s talk <ArrowUpRight size={20} aria-hidden="true" /></a><a href="tel:+919910187451">+91 99101 87451</a><a className="svc-text-link" href="https://calendly.com/sayam-unnity/30min">Book a conversation <ArrowUpRight size={16} aria-hidden="true" /></a></div><div className="svc-cta-bottom"><p>New Delhi · Working across {serviceAreas.slice(1).join(", ")}.</p><Link href={slug === "services" ? "/Services#directory" : "/Services"}>All services <ArrowUpRight size={14} aria-hidden="true" /></Link></div></div></section>;
}

export function ServiceReasons({ service }) {
  return <section className="svc-section svc-reasons-section"><div className="svc-container"><header className="svc-section-top"><p className="svc-eyebrow">WHY UNNITY</p><h2>Thoughtful work. <span>Clear accountability.</span></h2></header><ul className="svc-reasons">{service.reasons.map(([title, text]) => <HoverCard brand="unnity" as="li" key={title}><CardLogo size={44} /><div><h3>{title}</h3><p>{text}</p></div></HoverCard>)}</ul></div></section>;
}

import Image from "next/image";
import ServiceFish from "./ServiceFish";

export default function ServiceTechnology({ tools }) {
  const count = Math.min(4, tools.length);
  const groups = Array.from({ length: count }, (_, index) => tools.filter((_, toolIndex) => toolIndex % count === index));
  return <section className="svc-section svc-ecosystem" aria-labelledby="service-tools">
    <ServiceFish />
    <div className="svc-container"><header className="svc-section-top"><p className="svc-eyebrow">THE ECOSYSTEM</p><h2 id="service-tools">Good tools.<br /><span>Thoughtfully connected.</span></h2><p>The platforms behind the experience, selected for the work they need to do.</p></header>
      <div className="svc-ecosystem-grid" style={{ "--ecosystem-count": count }}>{groups.map((group, index) => <article className="svc-ecosystem-card" key={group[0].name} style={{ "--card-index": index }}><span className="svc-ecosystem-index">0{index + 1} / TOOLKIT</span>{group.map(tool => <div className="svc-ecosystem-tool" key={tool.name}>{tool.logo && <span className="svc-brand-asset"><Image src={`/images/technologies/${tool.logo}.svg`} alt={`${tool.name} logo`} width={42} height={42} /></span>}<h3>{tool.name}</h3><p>{tool.role}</p></div>)}</article>)}</div>
    </div>
  </section>;
}

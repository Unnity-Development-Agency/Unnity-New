import Image from "next/image";
import { ArrowUpRight, FileText, MapPin, ScanLine, Layers, Settings2 } from "lucide-react";
import CardLogo from "../CardLogo";
import "./service-presentation.css";

function presentationKind(service) {
  if (/gmb|google-my-business|duplicate-listing/.test(service.slug)) return "profile";
  if (/maintenance|backup|uptime|hosting|bug-fixes|updates-plugin|content-product/.test(service.slug)) return "care";
  if (/audit|seo-optimization/.test(service.slug)) return "audit";
  if (service.category === "Performance Marketing") return "campaign";
  if (service.category === "Social" || service.category === "Strategy & Brand") return "creative";
  return "system";
}

const styles = {
  profile: ["Business profile review", MapPin, "#216453"],
  care: ["Website care plan", Settings2, "#365a91"],
  audit: ["Inspection & recommendations", ScanLine, "#63508f"],
  campaign: ["Campaign planning", Layers, "#315c93"],
  creative: ["Creative direction", Layers, "#805048"],
  system: ["Experience & architecture", FileText, "#3c6074"],
};

export default function ServicePresentation({ service, title, text, index = 0 }) {
  const kind = presentationKind(service);
  const [label, Icon, accent] = styles[kind];
  const capabilities = service.capabilities;
  const focus = capabilities[index % capabilities.length];
  const details = Array.from({ length: Math.min(3, capabilities.length) }, (_, offset) => capabilities[(index + offset) % capabilities.length]);
  return <div className={`service-presentation presentation-${kind}`} style={{ "--presentation-accent": accent }}>
    <div className="presentation-chrome"><span><i /><i /><i /></span><span>UNNITY / {label}</span><Icon /></div>
    <div className="presentation-sheet">
      <header><div><span className="presentation-kicker">{service.name}</span><h4>{title}</h4></div><CardLogo brand={focus[2] || service.tools[0]?.logo} size={32} /></header>
      {kind === "creative" ? <div className="presentation-editorial">
        <div className="presentation-photo"><Image src={service.photography.primary} fill sizes="(max-width: 760px) 85vw, 500px" alt="" /><span>Visual direction</span></div>
        <div><span className="presentation-kicker">The brief</span><p>{text}</p><div className="presentation-swatches"><i /><i /><i /></div></div>
      </div> : kind === "profile" ? <div className="presentation-profile">
        <div className="presentation-map"><div /><MapPin /><span>Business information · Service area · Ownership</span></div>
        <div><span className="presentation-kicker">Review focus</span><p>{text}</p></div>
      </div> : <div className="presentation-focus"><span className="presentation-index">{String(index + 1).padStart(2, "0")}</span><div><span className="presentation-kicker">{kind === "campaign" ? "Campaign objective" : kind === "care" ? "Maintenance scope" : "Review focus"}</span><p>{text}</p></div></div>}
      <div className="presentation-details">{details.map(([name, description], i) => <div key={name}><span>{String(i + 1).padStart(2, "0")}</span><div><b>{name}</b><p>{description}</p></div><ArrowUpRight /></div>)}</div>
      <footer><span>{kind === "audit" || kind === "profile" ? "Evidence → Review → Recommendations" : kind === "care" ? "Plan → Maintain → Verify" : "Brief → Direction → Delivery"}</span><span>Service overview</span></footer>
    </div>
  </div>;
}

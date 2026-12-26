import { publicPath } from "@/lib/routes";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import CardLogo from "../CardLogo";
import EcosystemWave from "./EcosystemWave";
import catalogue from "./service-catalogue.json";
import { ecosystemGroups } from "./serviceEcosystem";
import "./ecosystem.css";

function CategoryMark({ design }) {
  return (
    <span className="svc-parent-logo svc-category-mark" aria-hidden="true">
      {design ? (
        <svg viewBox="0 0 32 32" fill="none">
          <path fill="#9B60F3" d="M16 2 30 16 16 30 2 16Z" />
          <circle cx="11" cy="16" r="8" fill="#1DC8C3" />
          <circle cx="21" cy="16" r="8" fill="#FD7997" />
          <path d="M16 9.76a8 8 0 0 1 0 12.48 8 8 0 0 1 0-12.48" fill="#fff" />
        </svg>
      ) : (
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M16 6 6 24h20ZM16 6v11L6 24m10-7 10 7" stroke="#795CC8" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="16" cy="6" r="5" fill="#7846D5" />
          <circle cx="6" cy="24" r="5" fill="#178CDF" />
          <circle cx="26" cy="24" r="5" fill="#ED5387" />
          <circle cx="16" cy="17" r="3.5" fill="#462C8C" />
        </svg>
      )}
    </span>
  );
}

function Technology({ tool }) {
  const { logo, name, role } = tool;
  return (
    <li title={role}>
      <span className="svc-tech-node">
        <CardLogo brand={logo} size={32} />
      </span>
      <span>{name === "WooCommerce" ? <>Woo<wbr />Commerce</> : name}</span>
    </li>
  );
}

function Branch({ group }) {
  const destination = catalogue.find(item => item.slug === group.route);
  const category = ["Design", "Design & production", "Social networks"].includes(group.title);
  return (
    <div className="svc-tech-group">
      <h3>
        {group.parent ? <span className="svc-parent-logo"><CardLogo brand={group.parent} size={34} /></span>
          : category && <CategoryMark design={group.title !== "Social networks"} />}
        {destination ? <Link href={destination.href}>{group.title}<ArrowUpRight size={12} aria-hidden="true" /></Link> : group.title}
      </h3>
      <ul aria-label={group.title}>
        {group.children.map(tool => <Technology key={tool.logo} tool={tool} />)}
      </ul>
    </div>
  );
}

export default function ServiceTechnology({ service, website, logos }) {
  const groups = ecosystemGroups(service, logos);
  const main = service.slug === "website-development";
  const title = main ? "Web development technologies" :
    service.slug === "social-media-marketing" ? "Social media platforms & tools" : service.name;
  const split = Math.ceil(groups.length / 2);
  const compact = groups.some(group => group.children.length > 3) || groups.length > 5;
  return (
    <section className="svc-ecosystem" aria-labelledby="service-tools">
      <EcosystemWave />
      <header>
        <p>The ecosystem</p>
        <h2 id="service-tools">{title}</h2>
      </header>
      <div className="svc-network" data-dense={compact} data-single={groups.length === 1}>
        <div className="svc-hub"><Image src="/images/unnity-logo.png" width={108} height={60} alt="Unnity" unoptimized /></div>
        {[groups.slice(0, split), groups.slice(split)].map((side, index) => side.length > 0 && (
          <div key={index} className="svc-network-side" data-side={index ? "right" : "left"}>
            {side.map(group => <Branch key={group.title} group={group} />)}
          </div>
        ))}
      </div>
      {website && !main && <Link className="svc-stack-link" href={publicPath("/services/website-development")+"#service-tools"}>View the full web development stack <ArrowUpRight size={15} aria-hidden="true" /></Link>}
    </section>
  );
}

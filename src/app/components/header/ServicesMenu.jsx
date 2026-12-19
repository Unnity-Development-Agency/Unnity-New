import { useState } from "react";
import CardLogo from "../CardLogo";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { serviceGroups, SERVICES_BASE } from "./navigation";
import "./services-menu.css";

export default function ServicesMenu({ pathname, onNavigate }) {
  const [branch, setBranch] = useState("app-development");
  const [expanded, setExpanded] = useState(serviceGroups[0].id);
  return (
    <div className="service-menu">
      <div className="service-menu-heading">
        <h2>Our services</h2>
        <Link href={SERVICES_BASE} onClick={onNavigate}>All services <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="service-menu-flat-grid">
        {serviceGroups.map(group => {
          const open = expanded === group.id;
          return (
            <section className="service-menu-flat-group" key={group.id} aria-labelledby={"menu-heading-" + group.id}>
              <div className="service-menu-group-heading">
                <CardLogo brand={group.brand} size={20} />
                <h3 id={"menu-heading-" + group.id}>{group.title}</h3>
                <span>{group.count}</span>
                <button type="button" aria-expanded={open} aria-controls={"menu-list-" + group.id}
                  aria-labelledby={"menu-heading-" + group.id}
                  onClick={() => setExpanded(open ? null : group.id)}>
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              </div>
              <ul id={"menu-list-" + group.id} data-expanded={open}>
                {group.items.map(service => (
                  <li key={service.slug} itemScope itemType="https://schema.org/SiteNavigationElement">
                    <Link itemProp="url" href={service.href} prefetch={false} onClick={onNavigate} aria-current={pathname === service.href ? "page" : undefined}>
                      <span itemProp="name" className="service-menu-label">{service.label}</span>
                      <span className="service-menu-tags">
                        {service.tag && <span className={"mega-tag mega-tag--" + service.tag.type}>{service.tag.type === "new" && <i aria-hidden="true" />}{service.tag.label}</span>}
                      </span>
                    </Link>
                    {service.children && (
                      <button className="service-branch-toggle" type="button"
                        aria-label={service.label + " specialisms"}
                        aria-controls={"children-" + service.slug}
                        aria-expanded={branch === service.slug}
                        onClick={() => setBranch(branch === service.slug ? null : service.slug)}>
                        <ChevronDown size={16} aria-hidden="true" />
                      </button>
                    )}
                    {service.children && <ul id={"children-" + service.slug} className="service-menu-children" aria-label={`${service.label} services`}>
                      {service.children.map(child => <li key={child.slug} itemScope itemType="https://schema.org/SiteNavigationElement"><Link itemProp="url" href={child.href} prefetch={false} onClick={onNavigate} aria-current={pathname === child.href ? "page" : undefined}><span itemProp="name">{child.label}</span><ArrowUpRight size={12} aria-hidden="true" /></Link></li>)}
                    </ul>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

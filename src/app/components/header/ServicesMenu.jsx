import { cities, cityFromSlug, cityPath } from "../services/cities";
import { useState } from "react";
import CardLogo from "../CardLogo";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { serviceGroups, SERVICES_BASE } from "./navigation";
import "./services-menu.css";

export default function ServicesMenu({ pathname, onNavigate }) {
  const [, base, first, second] = pathname.split("/");
  const selected = base === SERVICES_BASE.slice(1) && cityFromSlug(first);
  const city = selected || "Delhi";
  const current = base === "Services" ? (selected ? second : first) : "";
  const [branch, setBranch] = useState("app-development");
  const [expanded, setExpanded] = useState(serviceGroups[0].id);
  return (
    <div className="service-menu">
      <div className="service-menu-heading">
        <strong>Our services</strong>
        <nav className="service-cities" aria-label="Service locations">
          <strong><MapPin size={16} aria-hidden="true" />Find Services Everywhere</strong>
          <div>{cities.map(place => (
            <Link key={place} href={cityPath(place, current)} prefetch={false}
              aria-current={place === city ? "location" : undefined} onClick={onNavigate}>
              {place}
            </Link>
          ))}</div>
        </nav>
        <Link href={cityPath(city)} onClick={onNavigate}>All services <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="service-menu-flat-grid">
        {serviceGroups.map(group => {
          const open = expanded === group.id;
          return (
            <section className="service-menu-flat-group" key={group.id} aria-labelledby={"menu-heading-" + group.id}>
              <div className="service-menu-group-heading">
                <CardLogo brand={group.brand} size={20} />
                <span className="menu-group-title" id={"menu-heading-" + group.id}>{group.title}</span>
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
                    <Link itemProp="url" href={cityPath(city, service.slug)} prefetch={false} onClick={onNavigate} aria-current={pathname === cityPath(city, service.slug) ? "page" : undefined}>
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
                      {service.children.map(child => <li key={child.slug} itemScope itemType="https://schema.org/SiteNavigationElement"><Link itemProp="url" href={cityPath(city, child.slug)} prefetch={false} onClick={onNavigate} aria-current={pathname === cityPath(city, child.slug) ? "page" : undefined}><span itemProp="name">{child.label}</span><ArrowUpRight size={12} aria-hidden="true" /></Link></li>)}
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

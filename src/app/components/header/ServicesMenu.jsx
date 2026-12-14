import Link from "next/link";
import { ArrowUpRight, Code2, Megaphone, Users, Palette } from "lucide-react";
import { serviceGroups, SERVICES_BASE } from "./navigation";
import "./services-menu.css";

const icons = [Palette, Megaphone, Users, Code2];

export default function ServicesMenu({ pathname, onNavigate }) {
  return (
    <div className="service-menu">
      <div className="service-menu-heading">
        <div><p>EXPLORE UNNITY</p><h2>Our services</h2></div>
        <Link href={SERVICES_BASE} onClick={onNavigate}>All services <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="service-menu-flat-grid">
        {serviceGroups.map((group, index) => {
          const Icon = icons[index];
          return (
            <section className="service-menu-flat-group" key={group.id} aria-labelledby={"menu-heading-" + group.id}>
              <div className="service-menu-group-heading"><Icon size={18} aria-hidden="true" /><h3 id={"menu-heading-" + group.id}>{group.title}</h3><span>{group.items.length}</span></div>
              <p className="service-menu-group-description">{group.description}</p>
              <ul>
                {group.items.map(service => (
                  <li key={service.slug}>
                    <Link href={service.href} prefetch={false} onClick={onNavigate} aria-current={pathname === service.href ? "page" : undefined}>
                      <span className="service-menu-label">{service.label}</span>
                      <span className="service-menu-tags">
                        {service.parentLabel && <span className="service-parent-tag">{service.parentLabel}</span>}
                        {service.tag && <span className={"mega-tag mega-tag--" + service.tag.type}>{service.tag.type === "new" && <i aria-hidden="true" />}{service.tag.label}</span>}
                      </span>
                    </Link>
                    {service.children && <ul className="service-menu-children" aria-label={`${service.label} services`}>
                      {service.children.map(child => <li key={child.slug}><Link href={child.href} prefetch={false} onClick={onNavigate} aria-current={pathname === child.href ? "page" : undefined}>{child.label}<ArrowUpRight size={12} aria-hidden="true" /></Link></li>)}
                    </ul>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <div className="service-menu-footer"><span>Need help choosing the right service?</span><Link href="/contact" onClick={onNavigate}>Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    </div>
  );
}

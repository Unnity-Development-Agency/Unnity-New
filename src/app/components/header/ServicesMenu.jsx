import { internal } from "@/lib/routes";
import { cities, cityFromSlug, cityPath } from "../services/locations";
import { useEffect, useRef, useState } from "react";
import { countries } from "../services/locations";
import CountryCities from "./CountryCities";
import CardLogo from "../CardLogo";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ChartNoAxesColumnIncreasing, CodeXml, MessagesSquare, PenTool, Plus } from "lucide-react";
import { serviceGroups, SERVICES_BASE } from "./navigation";
import "./services-menu.css";
import { menuText } from "./menuText";

export default function ServicesMenu(props) {
  return <ServiceMenuContent key={props.pathname} {...props} />;
}

function ServiceMenuContent({ currentMarket, mobile, pathname, onNavigate, onDirectoryChange }) {
  const [, base, first, second, third] = internal(pathname || "").split("/");
  const inServices = base === SERVICES_BASE.slice(1);
  const initialCountry = currentMarket.market.slug === "india" ? undefined : currentMarket.market;
  const initialCity = inServices && cityFromSlug(first);
  const [choice, setChoice] = useState(null);
  const country = mobile || choice === null ? initialCountry : countries.find(item => item.slug === choice);
  const city = mobile || choice === null ? currentMarket.city : country?.cities[0] || "Delhi";
  const current = !inServices ? "" : initialCountry ? third : initialCity ? second : first;
  function servicePath(place, slug = "") {
    return cityPath(place, slug, country?.slug);
  }
  const menuRef = useRef(null);
  useEffect(() => {
    const menu = menuRef.current;
    function scrollRoutes(event) {
      if (!matchMedia("(min-width: 1100px)").matches || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.target.closest(".service-cities")) return;
      const lists = menu.querySelectorAll(".service-menu-route-list");
      const delta = event.deltaY * (event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? menu.clientHeight : 1);
      event.preventDefault();
      lists.forEach(list => { list.scrollTop += delta; });
    }
    menu.addEventListener("wheel", scrollRoutes, { passive: false });
    return () => menu.removeEventListener("wheel", scrollRoutes);
  }, []);
  return (
    <div className="service-menu" ref={menuRef} data-lenis-prevent>
      <div className="service-menu-heading">
        <CountryCities onCountryChange={slug => {
          setChoice(slug);
          const next = countries.find(item => item.slug === slug);
          onDirectoryChange(cityPath(next?.cities[0], "", next?.slug));
        }} places={country?.cities || cities} selected={city} country={country?.name} hrefFor={place => servicePath(place, current)} onNavigate={onNavigate} />
      </div>
      <ServiceGroups language={currentMarket.language} key={String(mobile)} city={city} servicePath={servicePath} pathname={pathname} onNavigate={onNavigate} />
    </div>
  );
}

const groupIcons = { googleads: ChartNoAxesColumnIncreasing, react: CodeXml, instagram: MessagesSquare, figma: PenTool };

function ServiceGroups({ language, city, servicePath, pathname, onNavigate }) {
  const t = label => menuText(label, language);
  const [expanded, setExpanded] = useState([]);
  const [branches, setBranches] = useState([]);
  function toggle(items, id) {
    return items.includes(id) ? items.filter(item => item !== id) : [...items, id];
  }
  function childLinks(items) {
    return items.map(child => <li key={child.slug} itemScope itemType="https://schema.org/SiteNavigationElement"><Link itemProp="url" href={servicePath(city, child.slug)} prefetch={false} onClick={onNavigate} aria-current={pathname === servicePath(city, child.slug) ? "page" : undefined}><span itemProp="name">{t(child.label)}</span><ArrowUpRight size={12} aria-hidden="true" /></Link>{child.children && <ul className="service-menu-children" aria-label={`${t(child.label)} services`}>{childLinks(child.children)}</ul>}</li>);
  }
  return (
    <div className="service-menu-flat-grid">
      {serviceGroups.map(group => {
        const open = expanded.includes(group.id);
        const Icon = groupIcons[group.brand];
        return (
          <section className="service-menu-flat-group" data-expanded={open} key={group.id} aria-labelledby={"menu-heading-" + group.id}>
            <div className="service-menu-group-heading">
              <span className="desktop-group-logo"><CardLogo brand={group.brand} size={20} /></span>
              <Icon className="mobile-group-icon" size={19} strokeWidth={1.65} aria-hidden="true" />
              <span className="menu-group-title" id={"menu-heading-" + group.id}>{t(group.title)}</span>
              <span>{group.count}</span>
              <button type="button" aria-expanded={open} aria-controls={"menu-list-" + group.id}
                aria-labelledby={"menu-heading-" + group.id}
                onClick={() => {
                  if (open) setBranches(items => items.filter(id => !group.items.some(service => service.slug === id)));
                  setExpanded(items => toggle(items, group.id));
                }}>
                <Plus size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
            <ul className="service-menu-route-list" tabIndex={0} aria-labelledby={"menu-heading-" + group.id} id={"menu-list-" + group.id} data-expanded={open}>
              {group.items.map(service => (
                <li key={service.slug} itemScope itemType="https://schema.org/SiteNavigationElement">
                  <Link className={service.heading ? "service-menu-subheading" : undefined} itemProp="url" href={servicePath(city, service.slug)} prefetch={false} onClick={onNavigate} aria-current={pathname === servicePath(city, service.slug) ? "page" : undefined}>
                    <span itemProp="name" className="service-menu-label">{service.children && service.slug !== "website-development" && <CardLogo service={service.slug} size={20} />}{t(service.label)}</span>
                    <span className="service-menu-tags">
                      {service.tag && <span className={"mega-tag mega-tag--" + service.tag.type}>{service.tag.type === "new" && <i aria-hidden="true" />}{service.tag.label}</span>}
                    </span>
                  </Link>
                  {service.children && (
                    <button className="service-branch-toggle" type="button"
                      aria-controls={"children-" + service.slug}
                      aria-expanded={branches.includes(service.slug)}
                      onClick={() => setBranches(items => toggle(items, service.slug))}>
                      {t(service.label)}
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                  )}
                  {service.children && (
                    <div className="service-branch-panel" id={"children-" + service.slug}>
                      <ul className="service-menu-children" aria-label={`${t(service.label)} services`}>
                        <li className="service-branch-overview">
                          <Link href={servicePath(city, service.slug)} prefetch={false} onClick={onNavigate}
                            aria-label={service.label + " overview"}>
                            {t("Overview")} <ArrowUpRight size={12} aria-hidden="true" />
                          </Link>
                        </li>
                        {childLinks(service.children)}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

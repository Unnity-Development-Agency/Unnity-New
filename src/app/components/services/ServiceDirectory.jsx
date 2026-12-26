"use client";

import { useRef, useState } from "react";
import CardLogo from "../CardLogo";
import { logoTheme } from "../cardTheme";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { cityPath } from "./cities";
import original from "./service-catalogue.json";

import { directoryGroups } from "./directory-groups";

const highlights = directoryGroups.map(group => {
  const items = original.filter(item => item.category === group.title);
  return {
    ...group,
    count: items.length,
    services: group.featured.map(slug => items.find(item => item.slug === slug)),
  };
});

export default function ServiceDirectory({ city, country, location, children, copy = {} }) {
  const catalogue = original.map(item => ({ ...item, name:copy[item.slug+"Name"] || item.name, summary:copy[item.slug+"Summary"] || item.summary }));
  const heading = title => copy[directoryGroups.find(g => g.title === title)?.id+"Title"] || (title === "Web & Apps" ? "Web & App Development" : title);
  const filters = useRef(null);
  const [category, setCategory] = useState("All services");
  const [query, setQuery] = useState("");
  const term = query.trim().toLocaleLowerCase();
  const visible = catalogue.filter(item => (category === "All services" || item.category === category) && `${item.name} ${item.summary} ${item.keywords} ${item.parent || ""} ${location}`.toLocaleLowerCase().includes(term));
  function selectCategory(title, button) {
    setCategory(title);
    const track = button.parentElement;
    if (track.scrollWidth <= track.clientWidth) return;
    const item = button.getBoundingClientRect();
    const bounds = track.getBoundingClientRect();
    track.scrollBy({
      left: item.left + item.width / 2 - bounds.left - bounds.width / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  function reset() {
    setQuery("");
    selectCategory("All services", filters.current.firstElementChild);
  }
  return <>
    <section className="svc-directory-hero">
      <div className="svc-container directory-split">
        <div className="directory-copy">
          {children}
          <div className="svc-actions">
            <a onClick={reset} href="#directory" className="primary-cta">{copy.primary || "Browse all " + catalogue.length + " services"} <ArrowDown size={18} aria-hidden="true" /></a>
            <a href="#service-enquiry" className="svc-text-link">{copy.secondary || "Discuss a project"} <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="svc-paths">
          {highlights.map(({ id, title, count, services }, index) => (
            <section className="directory-card" key={id}>
              <h2>
                <a href="#directory" onClick={() => {
                  setQuery("");
                  selectCategory(title, filters.current.children[index + 1]);
                }}>
                  <span>{heading(title)}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                  <small>{count} services</small>
                </a>
              </h2>
              <ul>
                {services.map(item => (
                  <li key={item.slug}>
                    <Link href={cityPath(city, item.slug, country)} prefetch={false}>
                      <CardLogo service={item.slug} size={19} />
                      <span>{copy[item.slug+"Name"] || item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
    <section id="directory" className="svc-section"><div className="svc-container">
    <header className="svc-section-top"><p className="svc-eyebrow">{copy.directoryLabel || "OUR EXPERTISE"}</p><h2>{copy.directoryTitle || "Explore our services."}</h2><p>{copy.directoryIntro || "Choose a category or search by service, platform or technology."}</p></header>
    <div className="svc-directory-controls"><div ref={filters} className="svc-filter-list" role="group" aria-label="Filter services by category">{["All services", ...directoryGroups.map(group => group.title)].map(title => <button key={title} aria-pressed={category === title} onClick={event => selectCategory(title, event.currentTarget)}>{heading(title)}</button>)}</div><label className="svc-service-search"><span>Search services or technologies</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Shopify, branding or video" /></label></div>
    <p role="status" aria-live="polite" className="svc-results-count">{visible.length} {visible.length === 1 ? "service" : "services"}{term ? ` matching “${query.trim()}”` : " to explore"}</p>
    {visible.length === 0 && <div className="svc-empty"><h3>No services match that search.</h3><p>Try a broader term or reset the filters to explore all services.</p><button className="svc-reset" onClick={reset}>Reset filters</button></div>}
    {directoryGroups.map(group => {
      const items = visible.filter(item => item.category === group.title);
      if (!items.length) return null;
      return <section className="svc-directory-group" key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}><header className="svc-group-header"><h2 id={`${group.id}-heading`}>{heading(group.title)}</h2><p>{copy[group.id+"Intro"] || group.description}</p></header><div className="svc-directory-list">{items.map(item => <Link className="svc-service-row" style={logoTheme({ service: item.slug })} key={item.slug} href={cityPath(city, item.slug, country)} title={item.name + " in " + location}><CardLogo service={item.slug} size={28} /><span>{item.parent && <small>{item.parent} / Specialist service</small>}<h3>{item.name}</h3><p>{item.summary}</p></span><ArrowUpRight size={21} aria-hidden="true" /></Link>)}</div></section>;
    })}
  </div></section>
  </>;
}

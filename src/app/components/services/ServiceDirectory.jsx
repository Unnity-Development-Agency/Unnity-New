"use client";

import { useState } from "react";
import CardLogo from "../CardLogo";
import { logoTheme } from "../cardTheme";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cityPath } from "./cities";
import catalogue from "./service-catalogue.json";

const directoryGroups = [
  { title: "Strategy & Brand", id: "strategy-brand", description: "Positioning, identity and stories that give your brand a clear direction." },
  { title: "Performance Marketing", id: "performance-marketing", description: "Search, social and marketplace campaigns connected to useful business outcomes." },
  { title: "Social", id: "social", description: "Content, creators and video that give people a reason to pay attention." },
  { title: "Web & Apps", id: "web-apps", description: "Websites, applications and connected systems built around the way your business works." },
];

export default function ServiceDirectory({ city }) {
  const [category, setCategory] = useState("All services");
  const [query, setQuery] = useState("");
  const term = query.trim().toLocaleLowerCase();
  const visible = catalogue.filter(item => (category === "All services" || item.category === category) && `${item.name} ${item.summary} ${item.keywords} ${item.parent || ""}`.toLocaleLowerCase().includes(term));
  function reset() { setCategory("All services"); setQuery(""); }
  return <section id="directory" className="svc-section"><div className="svc-container">
    <header className="svc-section-top"><p className="svc-eyebrow">OUR EXPERTISE</p><h2>Find the right starting point.</h2><p>Explore the full service catalogue, or narrow it down to the work you need. Every service connects to a wider team.</p></header>
    <div className="svc-directory-controls"><div className="svc-filter-list" role="group" aria-label="Filter services by category">{["All services", ...directoryGroups.map(group => group.title)].map(title => <button key={title} aria-pressed={category === title} onClick={() => setCategory(title)}>{title === "Web & Apps" ? "Web & App Development" : title}</button>)}</div><label className="svc-service-search"><span>Search services or technologies</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Shopify, branding or video" /></label></div>
    <p role="status" aria-live="polite" className="svc-results-count">{visible.length} {visible.length === 1 ? "service" : "services"}{term ? ` matching “${query.trim()}”` : " to explore"}</p>
    {visible.length === 0 && <div className="svc-empty"><h3>No services match that search.</h3><p>Try a broader term or reset the filters to explore all services.</p><button className="svc-reset" onClick={reset}>Reset filters</button></div>}
    {directoryGroups.map(group => {
      const items = visible.filter(item => item.category === group.title);
      if (!items.length) return null;
      return <section className="svc-directory-group" key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}><header className="svc-group-header"><h2 id={`${group.id}-heading`}>{group.title === "Web & Apps" ? "Web & App Development" : group.title}</h2><p>{group.description}</p></header><div className="svc-directory-list">{items.map(item => <Link className="svc-service-row" style={logoTheme({ service: item.slug })} key={item.slug} href={cityPath(city, item.slug)}><CardLogo service={item.slug} size={28} /><span>{item.parent && <small>{item.parent} / Specialist service</small>}<h3>{item.name}</h3><p>{item.summary}</p></span><ArrowUpRight size={21} aria-hidden="true" /></Link>)}</div></section>;
    })}
  </div></section>;
}

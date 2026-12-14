import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import catalogue from "./service-catalogue.json";

export default function WebsiteServiceLinks() {
  return <section className="svc-section svc-web-specialisms" aria-labelledby="website-specialisms"><div className="svc-container"><header className="svc-section-top"><p className="svc-eyebrow">WEBSITE DEVELOPMENT / SPECIALIST SERVICES</p><h2 id="website-specialisms">Choose the expertise<br /><span>your website needs.</span></h2><p>A complete build or a focused workstream. Explore each specialist service and how it fits into the wider website.</p></header><div className="svc-directory-list">{catalogue.filter(item => item.parent).map(item => <Link key={item.slug} href={item.href} className="svc-service-row"><span><h3>{item.name}</h3><p>{item.summary}</p></span><ArrowUpRight size={20} aria-hidden="true" /></Link>)}</div></div></section>;
}

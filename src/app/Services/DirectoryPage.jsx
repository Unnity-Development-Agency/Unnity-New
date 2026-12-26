import PageSchema from "@/app/components/PageSchema";
import { pageCopy } from "@/lib/page-copy";
import { cityPath, countryLabel } from "../components/services/locations";
import { localIntro } from "../components/services/LocalBrief";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "../components/Footer";
import ServiceDirectory from "../components/services/ServiceDirectory";
import { ServiceCTA } from "../components/services/ServiceSections";
import "../components/services/service-system.css";
import "../components/services/service-glass.css";

export default function DirectoryPage({ city = "Delhi", country }) {
  const copy = pageCopy(city, "", country?.slug);
  const countryName = countryLabel(country);
  const location = country ? city + ", " + countryName : city;
  const servicePath = slug => cityPath(city, slug, country?.slug);
  const projectBrief = country
    ? "Explore marketing, design and development services for businesses in " + location + ". Our New Delhi team works remotely with you to plan campaigns, build your website and review results in your time zone."
    : localIntro(city);
  return <><main className="svc-page" id="main-content" tabIndex={-1}>
    <ServiceDirectory copy={copy} city={city} country={country?.slug} location={location}>
        <p className="svc-eyebrow">{copy.eyebrow || "Unnity Media / " + (countryName || "India")}</p>
        <h1>{copy.title || "Digital marketing & web development"} <span>{copy.accent || <>in&nbsp;{city}.</>}</span></h1>
        <p className="svc-lead">
          {copy.intro || <>We build websites and mobile apps, manage paid campaigns and help businesses
          improve their <Link href={servicePath("seo-optimization")}>SEO</Link> and{" "}
          <Link href={servicePath("geo-ai-search-visibility-audit")}>visibility in AI search</Link>.</>}
        </p>
    </ServiceDirectory>
    <section className="svc-section svc-dark"><div className="svc-container svc-editorial"><header><p className="svc-eyebrow">{copy.planningLabel || "PROJECT PLANNING"}</p><h2>{copy.planningTitle || "Planning a project in " + city}</h2></header><div><p className="svc-large-copy">{copy.planningText || projectBrief}</p><p className="svc-muted">{copy.planningHint || "Tell us who you want to reach, what you already have and how you measure success."}</p><div className="svc-directory-links"><Link className="svc-text-link" href={servicePath("website-development")}>{copy.websiteLink || "Build a better website"} <ArrowUpRight size={17} /></Link><Link className="svc-text-link" href={servicePath("social-performance-combo")}>{copy.socialLink || "Connect content and campaigns"} <ArrowUpRight size={17} /></Link><Link className="svc-text-link" href={servicePath("ai-generated-videos")}>{copy.filmLink || "Explore AI films"} <ArrowUpRight size={17} /></Link></div></div></div></section>
    <PageSchema city={city} country={country?.slug} />
    <ServiceCTA copy={copy} city={city} country={country?.slug} />
  </main><Footer city={city} country={country?.slug} /></>;
}

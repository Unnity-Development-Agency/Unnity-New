import { serviceText } from "../components/services/ServiceText";
import PageSchema from "@/app/components/PageSchema";
import { pageCopy } from "@/lib/page-copy";
import { cityPath, countryLabel } from "../components/services/locations";
import { localIntro } from "../components/services/briefs.mjs";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "../components/Footer";
import ServiceDirectory from "../components/services/ServiceDirectory";
import { ServiceCTA } from "../components/services/ServiceSections";
import "../components/services/service-system.css";
import "../components/services/service-glass.css";

const research = {
  Austin: {
    fact: "In Austin, 30.3% of residents aged five and over spoke a language other than English at home in 2020–2024. Check the language used in your enquiries before translating a booking form.",
    url: "https://www.census.gov/quickfacts/fact/table/austincitytexas/NES010223",
  },
  Dallas: {
    fact: "In Dallas, 41.2% of residents aged five and over spoke a language other than English at home in 2020–2024. Compare the languages customers request with the support your team can offer through checkout and delivery.",
    url: "https://www.census.gov/quickfacts/fact/table/dallascitytexas/POP815224",
  },
};

export default function DirectoryPage({ city = "Delhi", country }) {
  const copy = pageCopy(city, "", country?.slug);
  const countryName = countryLabel(country);
  const location = country ? city + ", " + countryName : city;
  const servicePath = slug => cityPath(city, slug, country?.slug);
  const planningText = localIntro(city, country?.slug);
  const evidence = country?.slug === "united-states" && research[city];
  return <><main className="svc-page" id="main-content" tabIndex={-1}>
    <ServiceDirectory copy={copy} city={city} country={country?.slug} location={location}>
        <p className="svc-eyebrow">{copy.eyebrow || "Unnity / " + (countryName || "India")}</p>
        <h1>{copy.title || "Digital marketing & web development"} <span>{copy.accent || <>in&nbsp;{city}.</>}</span></h1>
        <p className="svc-lead">
          {copy.intro || <>Our digital marketing agency builds websites and mobile apps, manages <Link href={servicePath("google-ads")}><strong>Google Ads campaigns</strong></Link> and helps businesses
          improve their <Link href={servicePath("seo-optimization")}><strong>SEO</strong></Link> and{" "}
          <Link href={servicePath("geo-ai-search-visibility-audit")}><strong>visibility in AI search</strong></Link>.
          {country && " Our New Delhi team works remotely with businesses in " + location + "."}</>}
        </p>
    </ServiceDirectory>
    <section className="svc-section svc-dark"><div className="svc-container svc-editorial"><header><p className="svc-eyebrow">{copy.planningLabel || "PROJECT PLANNING"}</p><h2>{copy.planningTitle || "Planning a project in " + city}</h2></header><div><p className="svc-large-copy">{serviceText(copy.planningText || planningText, { city, country:country?.slug })}</p><p className="svc-muted">{copy.planningHint || "Tell us who you want to reach, what you already have and how you measure success."}</p><div className="svc-directory-links"><Link className="svc-text-link" href={servicePath("website-development")}>{copy.websiteLink || "Build a better website"} <ArrowUpRight size={17} /></Link><Link className="svc-text-link" href={servicePath("social-performance-combo")}>{copy.socialLink || "Connect content and campaigns"} <ArrowUpRight size={17} /></Link><Link className="svc-text-link" href={servicePath("ai-generated-videos")}>{copy.filmLink || "Explore AI films"} <ArrowUpRight size={17} /></Link></div></div></div></section>
    {evidence && !copy.planningText && (
      <aside className="svc-container py-8 text-sm leading-relaxed text-[#564762]">
        {evidence.fact} <a className="underline underline-offset-4" href={evidence.url}>U.S. Census Bureau QuickFacts</a>
      </aside>
    )}
    <PageSchema city={city} country={country?.slug} />
    <ServiceCTA copy={copy} city={city} country={country?.slug} />
  </main><Footer city={city} country={country?.slug} /></>;
}

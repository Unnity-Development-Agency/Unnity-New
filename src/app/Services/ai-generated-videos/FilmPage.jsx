import { searchMetadata } from "../../components/services/search-copy.mjs";
import { serviceText } from "../../components/services/ServiceText";
import ServiceTheme from "../../components/services/ServiceTheme";
import { heroTheme } from "../../components/services/hero-theme";
import { footerNavigation } from "../../components/services/market-links.mjs";
import { localFilm } from "../../components/services/market-content.mjs";
import PageSchema from "@/app/components/PageSchema";
import { pageCopy } from "@/lib/page-copy";
import { ServiceReasons } from "../../components/services/ServiceSections";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import FilmBackdrop from "../../components/AigeneratedVideoparts/FilmBackdrop";
import WorkVideos from "../../components/AigeneratedVideoparts/WorkVideos";
import AiUseCases from "../../components/AigeneratedVideoparts/AiUseCases";
import AiFilmProcess from "../../components/AigeneratedVideoparts/AiFilmProcess";
import AiFilmGuide, { AiFilmApproach, AiFilmFaq } from "../../components/AigeneratedVideoparts/AiFilmGuide";
import Footer from "../../components/Footer";
import "./ai-video-hero.css";
import "../../components/services/service-glass.css";

export default function FilmPage({ city, country }) {
  const film = localFilm(city, country);
  const service = { slug: "ai-generated-videos", city, country };
  const copy = { ...film.defaults, faqIntro: searchMetadata(service).faqIntro, ...pageCopy(city, "ai-generated-videos", country, "AI Video Production") };
  const theme = heroTheme({ slug: "ai-generated-videos" });
  const faqs = film.faqs.map(([question, answer],i) => ({question:copy["faq"+i+"Title"] || question, answer:serviceText(copy["faq"+i+"Text"] || answer, service)}));
  return (
    <><main id="main-content" className="ai-video-page service-themed" style={theme.style} tabIndex={-1}>
      <ServiceTheme theme={theme} />
      <section className="ai-video-hero" aria-labelledby="ai-video-heading">
        <FilmBackdrop />
        <div className="ai-video-container ai-video-hero-grid">
          <div className="ai-video-hero-copy">
            <p className="ai-video-eyebrow">{copy.eyebrow || "AI VIDEO PRODUCTION"}</p>
            <h1 id="ai-video-heading">{copy.title || "AI-generated videos in " + (city || "Delhi NCR") + "."}{" "}<br /><span>{copy.accent || "Produced like real films."}</span></h1>
            <p className="ai-video-lead">{serviceText(copy.intro, service) || "AI ad films, product videos and brand stories, written and directed by Unnity. From an unbuilt product to an impossible scene, we take the idea through script, edit, sound and colour."}</p>
            <div className="ai-video-actions">
              <Link className="primary-cta" href="mailto:sayam@unnity.in?subject=AI%20video%20production%20enquiry">{copy.primary || "Brief us on a film"} <ArrowUpRight size={22} aria-hidden="true" /></Link>
              <a className="primary-cta" href="#ai-films">{copy.secondary || "See the films"} <ArrowDown size={22} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>
      <WorkVideos copy={copy} />
      <AiUseCases copy={copy} />
      <ServiceReasons service={{ ...service, copy, name: "AI Video Production" }} />
      <AiFilmApproach copy={copy} />
      <AiFilmProcess copy={copy} />
      <AiFilmGuide copy={copy} />
      <AiFilmFaq copy={{ ...copy, faqIntro: serviceText(copy.faqIntro, service) }} faqs={faqs} />
      <PageSchema city={city} country={country} slug="ai-generated-videos" />
    </main><Footer serviceNavigation={footerNavigation("ai-generated-videos", city, country)} country={country} city={city} /></>
  );
}

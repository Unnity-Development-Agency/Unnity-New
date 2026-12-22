import { ServiceReasons } from "../../components/services/ServiceSections";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import FilmBackdrop from "../../components/AigeneratedVideoparts/FilmBackdrop";
import LocalBrief from "../../components/services/LocalBrief";
import { cityPath } from "../../components/services/cities";
import { site } from "../../site";
import { serviceAreas } from "../../components/services/service-seo";
import WorkVideos from "../../components/AigeneratedVideoparts/WorkVideos";
import AiUseCases from "../../components/AigeneratedVideoparts/AiUseCases";
import AiFilmProcess from "../../components/AigeneratedVideoparts/AiFilmProcess";
import AiFilmGuide, { AiFilmApproach, AiFilmFaq, FILM_FAQS } from "../../components/AigeneratedVideoparts/AiFilmGuide";
import Footer from "../../components/Footer";
import "./ai-video-hero.css";
import "../../components/services/service-glass.css";

export default function FilmPage({ city, country, description }) {
  const schema = { "@context": "https://schema.org", "@type": "Service", name: "AI Video Production", description, areaServed: (city ? [city] : serviceAreas).map(name => ({ "@type": "City", name })), serviceType: ["AI ad films", "AI product videos", "Multilingual AI video production"], provider: { "@type": "Organization", name: site.name, ...(site.url ? { url: site.url } : {}) }, ...(site.url ? { url: site.url + cityPath(city, "ai-generated-videos", country) } : {}) };
  return (
    <><main id="main-content" className="ai-video-page" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="ai-video-hero" aria-labelledby="ai-video-heading">
        <FilmBackdrop />
        <div className="ai-video-container ai-video-hero-grid">
          <div className="ai-video-hero-copy">
            <p className="ai-video-eyebrow">AI VIDEO PRODUCTION</p>
            <h1 id="ai-video-heading">AI-generated videos in {city || "Delhi NCR"}.{" "}<br /><span>Produced like real films.</span></h1>
            <p className="ai-video-lead">AI ad films, product videos and brand stories, written and directed by Unnity. From an unbuilt product to an impossible scene, we take the idea through script, edit, sound and colour.</p>
            <div className="ai-video-actions">
              <Link className="primary-cta" href="mailto:sayam@unnity.in?subject=AI%20video%20production%20enquiry">Brief us on a film <ArrowUpRight size={22} aria-hidden="true" /></Link>
              <a className="primary-cta" href="#ai-films">See the films <ArrowDown size={22} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>
      <WorkVideos />
      <AiUseCases />
      <ServiceReasons service={{ city, slug: "ai-generated-videos", name: "AI Video Production" }} />
      <AiFilmApproach />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FILM_FAQS.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }).replace(/</g, "\\u003c") }} />
      <AiFilmProcess />
      <LocalBrief city={city} service={{ country, slug: "ai-generated-videos", name: "AI video production" }} />
      <AiFilmGuide />
      <AiFilmFaq />
    </main><Footer country={country} city={city} /></>
  );
}

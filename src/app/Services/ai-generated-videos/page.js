import ServiceTechnology from "../../components/services/ServiceTechnology";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { site } from "../../site";
import { serviceAreas } from "../../components/services/service-seo";
import HomeMotion from "../../components/HomeMotion";
import FilmBackdrop from "../../components/AigeneratedVideoparts/FilmBackdrop";
import WorkVideos from "../../components/AigeneratedVideoparts/WorkVideos";
import AiUseCases from "../../components/AigeneratedVideoparts/AiUseCases";
import AiFilmProcess from "../../components/AigeneratedVideoparts/AiFilmProcess";
import AiFilmGuide, { AiFilmApproach, AiFilmFaq, FILM_FAQS } from "../../components/AigeneratedVideoparts/AiFilmGuide";
import Footer from "../../components/Footer";
import "./ai-video-hero.css";

const description = "AI video production in Delhi NCR for brand commercials, product films, social ads and multilingual videos. Written, directed and produced by Unnity Media.";
export const metadata = {
  title: "AI Video Production & Ad Films in Delhi NCR",
  description,
  ...(site.url ? { alternates: { canonical: "/Services/ai-generated-videos" } } : {}),
  openGraph: { title: "AI Video Production & AI Ad Films | Unnity Media", description, type: "website", ...(site.url ? { url: site.url + "/Services/ai-generated-videos" } : {}) },
  twitter: { card: "summary_large_image", title: "AI Video Production & AI Ad Films", description },
};

export default function AiGeneratedVideosPage() {
  const schema = { "@context": "https://schema.org", "@type": "Service", name: "AI Video Production", description, areaServed: serviceAreas.map(name => ({ "@type": "City", name })), serviceType: ["AI ad films", "AI product videos", "Multilingual AI video production"], provider: { "@type": "Organization", name: site.name, ...(site.url ? { url: site.url } : {}) }, ...(site.url ? { url: site.url + "/Services/ai-generated-videos" } : {}) };
  return (
    <><main id="main-content" className="ai-video-page" tabIndex={-1}>
      <HomeMotion rootSelector=".ai-video-page" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="ai-video-hero" aria-labelledby="ai-video-heading">
        <FilmBackdrop />
        <div className="ai-video-container ai-video-hero-grid">
          <div className="ai-video-hero-copy">
            <p className="ai-video-eyebrow">AI VIDEO PRODUCTION</p>
            <h1 id="ai-video-heading">AI-generated videos.<br /><span>Produced like real films.</span></h1>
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
      <ServiceTechnology service={{
        slug: "ai-generated-videos", name: "AI video production",
        tools: [
          { name: "DaVinci Resolve", logo: "davinciresolve" },
          { name: "Blender", logo: "blender" },
          { name: "Instagram", logo: "instagram" },
          { name: "YouTube", logo: "youtube" },
        ],
      }} />
      <AiFilmApproach />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FILM_FAQS.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }).replace(/</g, "\\u003c") }} />
      <AiFilmProcess />
      <AiFilmGuide />
      <AiFilmFaq />
    </main><Footer /></>
  );
}

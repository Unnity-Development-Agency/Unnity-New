import filmText from "./film-text.json";
import { Plus } from "lucide-react";
import AmbientFilm from "./AmbientFilm";
import HoverCard from "../HoverCard";
import "./ai-film-guide.css";

import { FILM_FAQS } from "../services/film-faq.mjs";
export { FILM_FAQS };
export default function AiFilmGuide({ copy = {} }) {
  return <section className="ai-delivery ai-guide-section" aria-labelledby="ai-delivery-heading">
      <div className="ai-video-container">
        <header className="ai-section-heading"><h2 id="ai-delivery-heading">{copy.delivery0Title || filmText.delivery.delivery0Title}</h2><p>{copy.delivery1Text || filmText.delivery.delivery1Text}</p></header>
        <div className="ai-delivery-layout">
          <div className="ai-format-composition" aria-label="Video delivery formats: landscape 16 by 9, square 1 by 1 and vertical 9 by 16">
            <div className="ai-format ai-format-wide"><AmbientFilm src="/AiVideos/previews/storyboard.webm" poster="/AiVideos/posters/uberlyfe.jpg" /><span>Brand film</span><strong>16:9</strong><small>Web & YouTube</small></div>
            <div className="ai-format ai-format-square"><AmbientFilm src="/AiVideos/Cupid2.webm" poster="/AiVideos/posters/cupid-velvet.jpg" /><span>Campaign cut</span><strong>1:1</strong><small>Social feeds</small></div>
            <div className="ai-format ai-format-tall"><AmbientFilm src="/AiVideos/previews/brief.webm" poster="/AiVideos/posters/cupid-tshirts.jpg" /><span>Social cut</span><strong>9:16</strong><small>Reels & Shorts</small></div>
          </div>
          <div className="ai-delivery-notes">
            <article><span>01 / THE MASTER</span><h3>{copy.delivery2Title || filmText.delivery.delivery2Title}</h3><p>{copy.delivery3Text || filmText.delivery.delivery3Text}</p></article>
            <article><span>02 / THE CUTDOWNS</span><h3>{copy.delivery4Title || filmText.delivery.delivery4Title}</h3><p>{copy.delivery5Text || filmText.delivery.delivery5Text}</p></article>
            <article><span>03 / THE VERSIONS</span><h3>{copy.delivery6Title || filmText.delivery.delivery6Title}</h3><p>{copy.delivery7Text || filmText.delivery.delivery7Text}</p></article>
          </div>
        </div>
      </div>
      <p className="ai-delivery-scope">{copy.delivery8Text || filmText.delivery.delivery8Text}</p>
    </section>;
}

export function AiFilmApproach({ copy = {} }) {
  return <section className="ai-fit ai-guide-section" aria-labelledby="ai-fit-heading"><div className="ai-video-container">
      <header className="ai-section-heading"><h2 id="ai-fit-heading">{copy.approach0Title || filmText.approach.approach0Title}</h2><p>{copy.approach1Text || filmText.approach.approach1Text}</p></header>
      <div className="ai-fit-grid">
        <HoverCard className="ai-fit-card"><span className="ai-fit-index">01</span><h3>{copy.approach2Title || filmText.approach.approach2Title}</h3><p>{copy.approach3Text || filmText.approach.approach3Text}</p><p className="ai-fit-example">{copy.approach4Text || filmText.approach.approach4Text}</p></HoverCard>
        <HoverCard className="ai-fit-card" tone="sage"><span className="ai-fit-index">02</span><h3>{copy.approach5Title || filmText.approach.approach5Title}</h3><p>{copy.approach6Text || filmText.approach.approach6Text}</p><p className="ai-fit-example">{copy.approach7Text || filmText.approach.approach7Text}</p></HoverCard>
        <HoverCard className="ai-fit-card" tone="rose"><span className="ai-fit-index">03</span><h3>{copy.approach8Title || filmText.approach.approach8Title}</h3><p>{copy.approach9Text || filmText.approach.approach9Text}</p><p className="ai-fit-example">{copy.approach10Text || filmText.approach.approach10Text}</p></HoverCard>
      </div>
    </div></section>;
}

export function AiFilmFaq({ copy = {}, faqs = FILM_FAQS }) {
  return <section className="ai-film-faq ai-guide-section" aria-labelledby="ai-film-faq-heading"><div className="ai-video-container">
      <header className="ai-section-heading"><h2 id="ai-film-faq-heading">{copy.faqTitle || "Before we make the first frame."}</h2><p>{copy.faqIntro || "Practical answers about AI video production, from your first brief to the final delivery."}</p></header>
      <div className="ai-film-questions">{faqs.map((item, index) => <details key={item.question}><summary><span className="ai-question-number">{String(index + 1).padStart(2, "0")}</span><h3>{item.question}</h3><Plus size={18} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div>
    </div></section>;
}

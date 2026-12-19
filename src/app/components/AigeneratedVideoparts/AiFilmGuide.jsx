import { Plus } from "lucide-react";
import AmbientFilm from "./AmbientFilm";
import HoverCard from "../HoverCard";
import "./ai-film-guide.css";

export const FILM_FAQS = [
  { question: "Can we approve the look before generating the whole film?", answer: "Ask for a storyboard and representative stills or a short motion test. Use that review to settle product appearance, camera movement and colour before commissioning the remaining shots." },
  { question: "What if our packaging changes after the first cut?", answer: "Send the new artwork and identify every shot where the pack appears. A flat label in a composited shot may be editable, while a moving product close-up may need a replacement shot. Confirm the affected versions before approving the change." },
  { question: "What is AI video production?", answer: "AI video production uses generative tools to create or extend footage within a filmmaking workflow. At Unnity Media, that workflow includes a brief, script, storyboard, shot selection, editing, colour and sound. The result can be a brand film, product video, commercial or social campaign." },
  { question: "How much does an AI video cost?", answer: "The quote depends on the film length, number and complexity of scenes, product references, voice-over, languages and final versions. Share your brief, reference films and intended channels so we can define a scope and estimate. A six-second cutdown and a narrative brand film need different production plans." },
  { question: "How long does production take?", answer: "Timing depends on the creative direction, shot complexity and review rounds. We agree milestones for the script, storyboard and final edit before production. Share a fixed launch date at the briefing stage so the scope can be planned around it." },
  { question: "Can you keep our product and branding accurate?", answer: "Product photographs, packaging artwork, brand guidelines and approved references give the film a clear visual foundation. Where generated footage cannot faithfully reproduce a label, interface or product detail, original assets, compositing or filmed material may be the better choice." },
  { question: "Can one film be adapted for different platforms and languages?", answer: "Yes. The brief can include vertical, square and landscape edits, shorter ad cuts, subtitles and language versions. We plan framing, on-screen text and voice-over around each destination. Hindi, English, regional-language and Arabic requirements should be agreed before production, including who reviews the translation." },
  { question: "Can AI-generated videos be used in paid advertising?", answer: "Commercial use depends on the rights attached to the selected tools and assets, as well as the intended placement. Music, footage, logos and any recognisable voice or likeness need appropriate permissions. We establish usage requirements in the brief and confirm the agreed delivery scope before release." },
  { question: "What do you need to start, and can we work remotely?", answer: "Send the campaign goal, audience, product assets, brand guidelines, reference films, deadline and required formats. Unnity Media is based in New Delhi and can coordinate briefs and reviews remotely for teams across India and international markets. We agree the review contacts and language requirements at the start." },
];

export default function AiFilmGuide() {
  return <section className="ai-delivery ai-guide-section" aria-labelledby="ai-delivery-heading">
      <div className="ai-video-container">
        <header className="ai-section-heading"><h2 id="ai-delivery-heading">One film. Built for the whole campaign.</h2><p>A launch film starts the story. A six-second hook earns attention. A regional voice brings it closer. We plan the versions together, so the idea holds its shape wherever it runs.</p></header>
        <div className="ai-delivery-layout">
          <div className="ai-format-composition" aria-label="Video delivery formats: landscape 16 by 9, square 1 by 1 and vertical 9 by 16">
            <div className="ai-format ai-format-wide"><AmbientFilm src="/AiVideos/previews/storyboard.webm" poster="/AiVideos/posters/uberlyfe.jpg" /><span>Brand film</span><strong>16:9</strong><small>Web & YouTube</small></div>
            <div className="ai-format ai-format-square"><AmbientFilm src="/AiVideos/Cupid2.webm" poster="/AiVideos/posters/cupid-velvet.jpg" /><span>Campaign cut</span><strong>1:1</strong><small>Social feeds</small></div>
            <div className="ai-format ai-format-tall"><AmbientFilm src="/AiVideos/previews/brief.webm" poster="/AiVideos/posters/cupid-tshirts.jpg" /><span>Social cut</span><strong>9:16</strong><small>Reels & Shorts</small></div>
          </div>
          <div className="ai-delivery-notes">
            <article><span>01 / THE MASTER</span><h3>The complete story</h3><p>Your approved brand or product film, finished with colour, voice and sound. The creative foundation for your website, launch presentation and campaign.</p></article>
            <article><span>02 / THE CUTDOWNS</span><h3>A stronger first few seconds</h3><p>Reels, Shorts and paid social edits with their own opening hook, pacing and call to action. Composed for the screen, rather than simply cropped to fit.</p></article>
            <article><span>03 / THE VERSIONS</span><h3>The same idea. Closer to home.</h3><p>Language, voice-over and captions adapted to the audience. Scope English, Hindi, regional or Arabic versions into the brief, with a clear review for each market.</p></article>
          </div>
        </div>
      </div>
      <p className="ai-delivery-scope">Formats, durations and language versions are agreed before production.</p>
    </section>;
}

export function AiFilmApproach() {
  return <section className="ai-fit ai-guide-section" aria-labelledby="ai-fit-heading"><div className="ai-video-container">
      <header className="ai-section-heading"><h2 id="ai-fit-heading">Choose the right way to make it.</h2><p>The story decides the production approach. We can discuss a fully generated film or a combination of original footage, design and AI.</p></header>
      <div className="ai-fit-grid">
        <HoverCard className="ai-fit-card"><span className="ai-fit-index">01</span><h3>Build the impossible</h3><p>Use AI for imagined environments, early product concepts and scenes that would be difficult to stage.</p><p className="ai-fit-example">Think: a concept launch or an unbuilt space.</p></HoverCard>
        <HoverCard className="ai-fit-card" tone="sage"><span className="ai-fit-index">02</span><h3>Keep the real details</h3><p>Use filmed footage or supplied assets when exact product geometry, a real demonstration or a personal performance matters.</p><p className="ai-fit-example">Think: a product close-up or founder interview.</p></HoverCard>
        <HoverCard className="ai-fit-card" tone="rose"><span className="ai-fit-index">03</span><h3>Bring both together</h3><p>Combine real products with generated settings, motion design and a considered edit for a campaign with room to explore.</p><p className="ai-fit-example">Think: your actual product in an imagined world.</p></HoverCard>
      </div>
    </div></section>;
}

export function AiFilmFaq() {
  return <section className="ai-film-faq ai-guide-section" aria-labelledby="ai-film-faq-heading"><div className="ai-video-container">
      <header className="ai-section-heading"><h2 id="ai-film-faq-heading">Before we make the first frame.</h2><p>Practical answers about AI video production, from your first brief to the final delivery.</p></header>
      <div className="ai-film-questions">{FILM_FAQS.map((item, index) => <details key={item.question}><summary><span className="ai-question-number">{String(index + 1).padStart(2, "0")}</span><h3>{item.question}</h3><Plus size={18} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div>
    </div></section>;
}

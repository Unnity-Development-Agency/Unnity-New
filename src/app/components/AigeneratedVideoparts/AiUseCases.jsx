"use client";

import { Clapperboard, Package, Scissors, UserRound, Languages, Camera, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { followCardPointer } from "../cardPointer";
import "../SeoContent.css";

const USE_CASES = [
  {
    title: "Ad films & commercials",
    icon: Clapperboard,
    tone: "lilac",
    text: "AI ad films built around a script, a narrative and a considered grade. From full-length brand commercials to shorter campaign edits, the work follows the same creative discipline: a clear idea, a strong story and a finish suited to the channel.",
  },
  {
    title: "Product & concept films",
    icon: Package,
    tone: "sage",
    text: "AI product videos for ideas that are not manufactured yet or cannot be shipped to a set. Bring a launch, pitch or product concept into view, and agree on the creative direction before committing to physical production.",
  },
  {
    title: "Social & performance cuts",
    icon: Scissors,
    tone: "rose",
    text: "One film, adapted for the way people watch. Vertical, square, six-second and fifteen-second edits, with or without on-screen text. AI video ads for Instagram, Facebook and YouTube give performance teams the versions they need without a reshoot for every format.",
  },
  {
    title: "Founder & spokesperson videos",
    icon: UserRound,
    tone: "blue",
    text: "Presenter-led explainers and corporate messages using AI avatars. A practical format for teams that need consistent spokesperson videos across products, updates and languages, with a clear script and a repeatable delivery style.",
  },
  {
    title: "Multilingual & regional versions",
    icon: Languages,
    tone: "peach",
    text: "One film, adapted to the language and context of each market, including Arabic for the Gulf. We already produce Arabic video for Metso's Middle East operation. The same attention to voice, wording and local context shapes our multilingual AI video production.",
  },
  {
    title: "Scenes you cannot shoot",
    icon: Camera,
    tone: "lavender",
    text: "Aerial perspectives, impossible camera moves, changing seasons and interiors that would otherwise need a build. AI-generated scenes make room for ideas beyond the limits of a location or a shoot day, giving the film a creative advantage as well as a production alternative.",
  },
];

export default function AiUseCases() {
  return (
    <section className="ai-usecases" aria-labelledby="ai-usecases-heading">
      <div className="ai-video-container">
        <header className="ai-section-heading">
          <h2 id="ai-usecases-heading">Six things worth making this way</h2>
          <p>AI video production makes the most sense when it gives the idea more room. These are the formats where we put it to work.</p>
        </header>
        <div className="ai-usecases-grid">
          {USE_CASES.map(({ title, icon: Icon, tone, text }) => (
            <article className="expertise-card ai-usecase-card" key={title} data-tone={tone} onPointerMove={followCardPointer}>
              <span className="expertise-sheen" aria-hidden="true" />
              <div className="expertise-card-top"><span className="expertise-icon"><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></span></div>
              <h3>{title}</h3>
              <div className="expertise-detail-copy"><p>{text}</p></div>
            </article>
          ))}
        </div>
        <div className="ai-video-closing"><p>Have a film in mind?</p><Link className="primary-cta" href="/contact">Share your brief <ArrowUpRight size={22} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}

"use client";

import { publicPath } from "@/lib/routes";
import CardLogo from "../CardLogo";
import { logoTheme } from "../cardTheme";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { followCardPointer } from "../cardPointer";
import "../SeoContent.css";

import { USE_CASES } from "./uses.mjs";

import filmText from "./film-text.json";

export default function AiUseCases({ copy = {} }) {
  return (
    <section className="ai-usecases" aria-labelledby="ai-usecases-heading">
      <div className="ai-video-container">
        <header className="ai-section-heading">
          <h2 id="ai-usecases-heading">{copy.uses0Title || filmText.uses.uses0Title}</h2>
          <p>{copy.uses1Text || filmText.uses.uses1Text}</p>
        </header>
        <div className="ai-usecases-grid">
          {USE_CASES.map(({ title, brand, text }, index) => (
            <article className="expertise-card ai-usecase-card" key={title} style={logoTheme({ brand })} onPointerMove={followCardPointer}>
              <span className="expertise-sheen" aria-hidden="true" />
              <div className="expertise-card-top"><span className="expertise-icon"><CardLogo brand={brand} /></span></div>
              <h3>{copy["case"+index+"Title"] || title}</h3>
              <div className="expertise-detail-copy"><p>{copy["case"+index+"Text"] || text}</p></div>
            </article>
          ))}
        </div>
        <div className="ai-video-closing"><p>{copy.uses2Text || filmText.uses.uses2Text}</p><Link className="primary-cta" href={publicPath("/contact")}>Share your brief <ArrowUpRight size={22} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}

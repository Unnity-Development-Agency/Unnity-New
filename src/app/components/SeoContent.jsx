"use client";

import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Search,
  MessagesSquare,
  PanelsTopLeft,
  Target,
  Palette,
} from "lucide-react";
import "./SeoContent.css";
import { followCardPointer } from "./cardPointer";

/* ---------------------------------------------------------------
   EDIT ONLY THIS PART.
   In any text:  **bold keyword**   and   [[underlined keyword]]
   Add or remove cards freely, the grid adjusts itself.
---------------------------------------------------------------- */
const HEADING = "Digital marketing, SEO and creative services across India";

const INTRO =
  "A closer look at what we do, who we do it for and the categories we have spent years working in. We are a [[digital marketing agency in Delhi]] serving brands across [[Delhi NCR]] and every major Indian metro.";

const CARDS = [
  {
    title: "Digital Marketing Company",
    label: "Digital marketing",
    headline: "One strategy. Every channel.",
    summary:
      "Bring your search, social, content and website together with a plan built around leads and revenue.",
    tags: ["Channel strategy", "Funnel audits", "Reporting"],
    icon: ChartNoAxesCombined,
    tone: "lilac",
    text: "Choosing a **Digital Marketing Company** usually means choosing who to blame when the numbers slip, because search sits with one vendor and ads with another. Unnity removes that problem by running the entire stack ourselves, so **SEO**, [[performance marketing]], [[social media]], content and **web development** answer to a single strategy and a single scorecard. We start by finding where your funnel actually leaks, then fix the biggest gap first. Our clients get a [[digital marketing company in Delhi]] that reports on qualified leads and revenue rather than impressions. Book a free audit and we will show you exactly where it is going.",
  },
  {
    title: "SEO Services Company in Delhi",
    label: "Search & SEO",
    headline: "Get found by the right people.",
    summary:
      "Help customers discover your business through stronger search visibility and a technically sound website.",
    tags: ["Technical SEO", "Local search", "Content strategy"],
    icon: Search,
    tone: "sage",
    text: "Search now happens in three places at once, and most agencies still optimise for one of them. As an **SEO Services Company in Delhi**, Unnity builds visibility across Google rankings, featured snippets and the AI answers buyers trust before they ever click a link. That means **technical SEO**, **on page optimisation**, content depth and authority building working as one programme. Whether you need [[local SEO]] for map visibility, **ecommerce SEO** for category depth, **B2B SEO** for long sales cycles or [[multilingual SEO]] for global rollouts, the approach stays white hat. Request a free SEO audit and get a prioritised list of what to fix first.",
  },
  {
    title: "Social Media Marketing Agency in Delhi",
    label: "Social media",
    headline: "Give people a reason to follow.",
    summary:
      "Build a consistent presence with relevant content, community engagement and creative made for each platform.",
    tags: ["Content creation", "Community", "Paid social"],
    icon: MessagesSquare,
    tone: "rose",
    text: "Most brands do not have a posting problem, they have a relevance problem, and no amount of scheduled content fixes creative that stopped working three months ago. Unnity works as a [[Social Media Marketing Agency in Delhi]] that treats social as a performance channel rather than a calendar to fill, combining **platform strategy**, **content production**, community management, [[influencer partnerships]] and **paid social** into one plan. We test formats across **Instagram**, **LinkedIn**, **Facebook** and **YouTube** so audience growth feeds directly into enquiries. Talk to our social team about a plan built for your category.",
  },
  {
    title: "Website Designing and Development Company in Delhi",
    label: "Web design & development",
    headline: "A better website. A clearer journey.",
    summary:
      "Turn visits into enquiries with fast, easy-to-use websites that connect design, development and SEO.",
    tags: ["UI/UX design", "Ecommerce", "Development"],
    icon: PanelsTopLeft,
    tone: "blue",
    text: "A website that looks impressive but loads slowly and buries the enquiry form is an expensive brochure, not a business asset. Unnity is a [[Website Designing and Development Company in Delhi]] where design, development, SEO and conversion specialists work on the same build, so your site launches search ready. We design in Figma and develop on **Next.js**, with **clean site architecture**, **schema markup** and **Core Web Vitals** baked in from the first wireframe. From [[corporate websites]] to [[ecommerce platforms]] and **mobile apps**, share your requirement and we will send back a proposal with clear scope, timeline and cost.",
  },
  {
    title: "Google Ads and Performance Marketing Agency",
    label: "Performance marketing",
    headline: "Make your ad spend work harder.",
    summary:
      "Reach high-intent audiences and connect every campaign to measurable leads, calls and sales.",
    tags: ["Google Ads", "Meta Ads", "Conversion tracking"],
    icon: Target,
    tone: "peach",
    text: "Paid media rewards the teams that measure the right thing. As a **Google Ads Agency in Delhi**, Unnity structures accounts around intent, not around keywords alone, then ties every rupee to a lead, a call or a sale. Our work covers **search campaigns**, [[performance max]], **display and remarketing**, **Meta Ads** and conversion tracking that you can actually trust. We review search terms weekly, cut waste early and scale what works. If your cost per lead keeps creeping up, ask for a free account review and we will show you where the budget is leaking.",
  },
  {
    title: "Branding and Creative Agency in Delhi",
    label: "Branding & creative",
    headline: "Make your brand unmistakable.",
    summary:
      "Give your business a clear identity and a consistent visual language across every customer touchpoint.",
    tags: ["Brand identity", "Ad creatives", "Art direction"],
    icon: Palette,
    tone: "lavender",
    text: "Good creative is the part of marketing that nobody can automate away. Unnity is a [[Branding and Creative Agency in Delhi]] that builds **brand identity**, **logo design**, **ad creatives** and **UI/UX design** with a clear job in mind: make the right buyer stop, understand and act. We run **brand consultation** sessions before any design begins, so the visuals follow the positioning instead of guessing at it. Whether you are launching a new brand or refreshing an old one, talk to our creative team about a direction that fits your category and your budget.",
  },
];

function Rich({ text }) {
  return text
    .split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith("**") || part.startsWith("[[") ? (
        <strong key={i}>{part.slice(2, -2)}</strong>
      ) : (
        <span key={i}>{part}</span>
      ),
    );
}

export default function SeoContent() {
  return (
    <section className="expertise-section" aria-labelledby="expertise-heading">
      <div className="expertise-inner">
        <header className="expertise-heading">
          <p className="expertise-eyebrow">OUR EXPERTISE</p>
          <h2 id="expertise-heading">{HEADING}</h2>
          <p className="expertise-intro">
            <Rich text={INTRO} />
          </p>
        </header>
        <div className="expertise-grid">
          {CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <article
                className="expertise-card"
                data-tone={card.tone}
                key={card.title}
                onPointerMove={followCardPointer}
              >
                <span className="expertise-sheen" aria-hidden="true" />
                <div className="expertise-card-top">
                  <span className="expertise-icon">
                    <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="expertise-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{card.label}</h3>
                <p className="expertise-promise">{card.headline}</p>
                <div className="expertise-detail-copy">
                  <p>
                    <Rich text={card.text} />
                  </p>
                </div>
                <ul
                  className="expertise-tags"
                  aria-label={card.label + " capabilities"}
                >
                  {card.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a className="expertise-card-link" href="/contact">
                  Discuss your project{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
        <div className="expertise-footer">
          <p>
            Not sure where to start? Let&apos;s find the right fit for your
            brand.
          </p>
          <a href="/contact">
            Talk to our team <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import ProcessTimeline from "./ProcessTimeline";
import ProcessBackground, { processColor } from "./ProcessBackground";

const STEPS = [
  {
    title: "Contact us",
    text: "Get in touch by email, phone or the form on this page.",
  },
  {
    title: "Share your goals",
    text: "Tell us about your business and what you want digital marketing to achieve.",
  },
  {
    title: "Consultation",
    text: "A Digital Markitors strategist discusses the strategies and solutions that fit your needs.",
  },
  {
    title: "Proposal & plan",
    text: "You receive a customised plan with strategies, timelines and expected outcomes.",
  },
  {
    title: "Partner & grow",
    text: "We execute, report transparently and keep improving what drives measurable results.",
  },
];

const FONT =
  "'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

export default function HowWeWork() {
  return (
    <section
      style={{ fontFamily: FONT, backgroundColor: processColor }}
      className="home-process relative isolate overflow-hidden px-5 py-14 text-white sm:px-8 md:py-16"
    >
      <ProcessBackground />

      <div className="relative mx-auto max-w-[1280px] overflow-hidden">
        <header className="home-heading-surface mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(30px,3.0vw,42px)] font-normal leading-[1.1] tracking-[-0.02em]">
            How we work with you
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-white/65">
            Stop guessing and start growing. Here’s what happens after you get
            in touch.
          </p>
        </header>

        <ProcessTimeline steps={STEPS} />
      </div>
    </section>
  );
}

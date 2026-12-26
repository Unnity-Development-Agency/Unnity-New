"use client";

import ProcessTimeline from "./ProcessTimeline";
import ProcessBackground, { processColor } from "./ProcessBackground";

import { STEPS, workIntro } from "./work-steps.mjs";
const FONT =
  "'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

export default function HowWeWork({ copy = {} }) {
  return (
    <section
      style={{ fontFamily: FONT, backgroundColor: processColor }}
      className="home-process relative isolate overflow-hidden px-5 py-14 text-white sm:px-8 md:py-16"
    >
      <ProcessBackground />

      <div className="relative mx-auto max-w-[1280px] overflow-hidden">
        <header className="home-heading-surface mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(30px,3.0vw,42px)] font-normal leading-[1.1] tracking-[-0.02em]">
            {copy.workHeading || "How we work with you"}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-white/65">
            {copy.workIntro || workIntro}
          </p>
        </header>

        <ProcessTimeline steps={STEPS.map((step,i)=>({ title:copy["work"+i+"Heading"] || step.title, text:copy["work"+i+"Body"] || step.text }))} />
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

const FAQ_DATA = [
  {
    label: "Getting started",
    items: [
      { q: "Should my business start with SEO, Google Ads or a website redesign?", a: "Start with the gap in your customer journey. If relevant visitors already arrive but cannot enquire, fix the website first. If the offer converts and you want to test demand, consider paid search. For recurring questions buyers research before contacting you, build a useful organic search presence." },
      { q: "What should I bring to the first agency call?", a: "Bring your website, the offer you want to promote, the areas you serve and an example of a good customer enquiry. Recent sales or campaign figures help establish a baseline. You can discuss the brief before granting account access." },
      { q: "Can our team in Delhi NCR work with Unnity Media remotely?", a: "Yes. Unnity Media is based in New Delhi and can coordinate briefs and reviews remotely. For work involving a shoot, share the location, available dates and permissions so production arrangements can be scoped separately." },
    ],
  },
  {
    label: "Pricing & plans",
    items: [
      { q: "How do I compare two digital marketing agency quotes?", a: "Compare the same deliverables, channels, revision rounds and reporting frequency. Ask each agency to identify media spend, production, creator fees and software subscriptions separately so the total cost is clear." },
      { q: "Is advertising spend part of the agency fee?", a: "Budget for the media and the work to manage it separately. The proposal should identify who pays the platform, who approves budget changes and whether creative production is included." },
      { q: "What affects the cost of a website or campaign launch?", a: "A standard page with supplied content takes different work from a catalogue migration or an original shoot. Share your required pages or assets, integrations, launch date and approval process so the estimate reflects the actual job." },
    ],
  },
  {
    label: "Work & results",
    items: [
      { q: "How can I tell whether marketing is producing qualified enquiries?", a: "Define a qualified enquiry with the sales team, then record which leads meet that definition and which become customers. Compare those outcomes with campaign spend and source, alongside traffic and form submissions." },
      { q: "Who should own the ad accounts, website domain and analytics?", a: "Keep a business-controlled administrator account and billing contact for each platform. Grant collaborators the access their work requires and agree on handover of files, documentation and any licensed assets in the proposal." },
      { q: "What should a useful agency report tell me?", a: "It should explain what changed, what the evidence suggests and what decision comes next. For a local service campaign that might mean comparing booked appointments by area before deciding where to spend the next budget." },
    ],
  },
];
const FONT =
  "'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function Row({ n, item, open, onToggle, id }) {
  return (
    <li
      className={[
        "relative rounded-[2px] transition-[background-color,box-shadow] duration-300 motion-reduce:transition-none",
        open
          ? "bg-white shadow-[0_1px_2px_rgba(42,22,80,0.05),0_14px_32px_-16px_rgba(42,22,80,0.18)]"
          : "bg-transparent",
      ].join(" ")}
    >
      {/* hairline divider (hides while the row is lifted) */}
      <span
        aria-hidden="true"
        className={[
          "absolute inset-x-0 bottom-0 h-px bg-[#E3DFEA] transition-opacity duration-300 motion-reduce:transition-none",
          open ? "opacity-0" : "opacity-100",
        ].join(" ")}
      />
      {/* left rail grows from the top when open */}
      <span
        aria-hidden="true"
        className={[
          "absolute left-0 top-0 h-full w-[2px] origin-top bg-[#2A1650] transition-transform duration-500 motion-reduce:transition-none",
          EASE,
          open ? "scale-y-100" : "scale-y-0",
        ].join(" ")}
      />

      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          className="flex w-full items-center gap-4 px-4 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#2A1650]/40 sm:gap-5 sm:px-5"
        >
          <span
            className={[
              "w-6 shrink-0 text-[13px] font-medium tabular-nums transition-colors duration-300 motion-reduce:transition-none",
              open ? "text-[#2A1650]" : "text-[#2A1650]/35",
            ].join(" ")}
          >
            {n}
          </span>
          <span
            className={[
              "flex-1 text-[16px] font-medium leading-snug transition-transform duration-500 motion-reduce:transition-none sm:text-[17px]",
              EASE,
              open ? "translate-x-1 text-[#2A1650]" : "text-[#2A1650]/85",
            ].join(" ")}
          >
            {item.q}
          </span>
          <span
            aria-hidden="true"
            className={[
              "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 motion-reduce:transition-none",
              open
                ? "border-[#2A1650] bg-[#2A1650]"
                : "border-[#2A1650]/20 bg-transparent",
            ].join(" ")}
          >
            <span
              className={[
                "absolute h-px w-3 transition-colors duration-300 motion-reduce:transition-none",
                open ? "bg-white" : "bg-[#2A1650]",
              ].join(" ")}
            />
            <span
              className={[
                "absolute h-3 w-px transition-all duration-500 motion-reduce:transition-none",
                EASE,
                open
                  ? "rotate-90 bg-white opacity-0"
                  : "rotate-0 bg-[#2A1650] opacity-100",
              ].join(" ")}
            />
          </span>
        </button>
      </h3>

      {/* Smooth height: animating grid rows 0fr → 1fr, no measuring needed */}
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={[
          "grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none",
          EASE,
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={[
              "pb-6 pl-[calc(1rem+1.5rem+1rem)] pr-4 transition-[opacity,transform] duration-500 motion-reduce:transition-none sm:pl-[calc(1.25rem+1.5rem+1.25rem)] sm:pr-16",
              EASE,
              open
                ? "translate-y-0 opacity-100 delay-100"
                : "-translate-y-1 opacity-0",
            ].join(" ")}
            aria-hidden={!open}
          >
            <p className="max-w-[60ch] text-[14px] leading-[1.75] text-[#4F4860]">
              {item.a}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function FAQ() {
  const [cat, setCat] = useState(0);
  const [open, setOpen] = useState("0-0");

  const pick = (i) => {
    setCat(i);
    setOpen(`${i}-0`);
  };

  return (
    <section
      style={{ fontFamily: FONT, backgroundColor: "#F8F8F6" }}
      className="px-5 py-14 sm:px-8 md:py-20"
    >
      <style>{`@keyframes faqIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>

      <div className="home-faq-layout mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-12 lg:gap-14">
        {/* Left: heading + category switcher */}
        <div className="home-faq-intro text-center lg:col-span-4 lg:self-start lg:sticky lg:top-24 lg:text-left">
          <h2 className="text-[clamp(30px,3.2vw,46px)] font-normal leading-[1.1] tracking-[-0.02em] text-[#2A1650]">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-[14px] lg:mx-0 leading-relaxed text-[#6F677D]">
            Straight answers about how we work, what it costs and what to
            expect.
          </p>

          <div
            role="group"
            aria-label="FAQ categories"
            className="home-faq-tabs -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-8 lg:flex-col lg:gap-0 max-lg:[&>*:first-child]:ml-auto max-lg:[&>*:last-child]:mr-auto lg:overflow-visible lg:border-l lg:border-[#E3DFEA] lg:px-0 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {FAQ_DATA.map((c, i) => {
              const active = i === cat;
              return (
                <button
                  key={c.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => pick(i)}
                  className={[
                    "relative flex shrink-0 items-center justify-between gap-6 whitespace-nowrap rounded-full border px-4 py-2 text-[14px] transition-colors duration-300 motion-reduce:transition-none",
                    "lg:rounded-none lg:border-0 lg:px-5 lg:py-3",
                    active
                      ? "border-[#2A1650] bg-[#2A1650] text-white lg:bg-transparent lg:text-[#2A1650]"
                      : "border-[#2A1650]/20 text-[#2A1650]/65 hover:text-[#2A1650]",
                  ].join(" ")}
                >
                  {/* active marker on the vertical rail (desktop) */}
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -left-px top-0 hidden h-full w-[2px] bg-[#2A1650] transition-opacity duration-300 motion-reduce:transition-none lg:block",
                      active ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                  />
                  <span className={active ? "font-medium" : ""}>{c.label}</span>
                  <span className="hidden text-[12px] tabular-nums opacity-50 lg:inline">
                    {String(c.items.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: accordion */}
        <div className="lg:col-span-8">
          <ul
            key={cat}
            className="flex flex-col gap-1"
            style={{
              animation: "faqIn 0.45s cubic-bezier(0.22,1,0.36,1) both",
            }}
          >
            {FAQ_DATA[cat].items.map((item, i) => {
              const id = `faq-${cat}-${i}`;
              const key = `${cat}-${i}`;
              return (
                <Row
                  key={key}
                  id={id}
                  n={String(i + 1).padStart(2, "0")}
                  item={item}
                  open={open === key}
                  onToggle={() => setOpen(open === key ? null : key)}
                />
              );
            })}
          </ul>

          <p className="mt-6 px-4 text-center text-[14px] text-[#6F677D] sm:px-5 lg:text-left">
            Can’t find what you’re looking for?{" "}
            <a
              href="/contact"
              className="font-medium text-[#2A1650] underline decoration-[#2A1650]/30 underline-offset-4 transition-colors hover:decoration-[#2A1650]"
            >
              Talk to us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

/* Placeholder content: edit questions and answers to match what Unnity actually offers. */
const FAQ_DATA = [
  {
    label: "Getting started",
    items: [
      {
        q: "How do we get started working together?",
        a: "Reach out through the form, phone or email. We set up a short call to understand your business and goals, then send a plan with timelines and expected outcomes within a few working days.",
      },
      {
        q: "Do you work with small businesses or only large brands?",
        a: "Both. We take on a limited number of clients at a time so every account gets proper attention, whatever its size.",
      },
      {
        q: "Which services can you handle under one roof?",
        a: "Performance marketing, social media, SEO and content, website design and development, and brand creatives. You can start with one and add more as you grow.",
      },
      {
        q: "Who will I be talking to day to day?",
        a: "A dedicated strategist leads your account and is your single point of contact, so you always know who is working on what.",
      },
    ],
  },
  {
    label: "Pricing & plans",
    items: [
      {
        q: "How is pricing decided?",
        a: "Pricing depends on scope, channels and effort rather than a fixed rate card. Your proposal lists exactly what is included, so there are no surprises later.",
      },
      {
        q: "Do I have to sign a long contract?",
        a: "We keep terms simple and flexible. Most work starts with an initial period long enough to gather meaningful data, then continues month to month.",
      },
      {
        q: "Is the ad budget included in your fee?",
        a: "Ad spend is separate and paid directly to the platforms, so you can always see where your money goes. Our fee covers strategy, execution and reporting.",
      },
      {
        q: "Can I change or pause my plan later?",
        a: "Yes. As your goals shift we can adjust scope, add services or pause work. Just tell your strategist and we will sort it out.",
      },
    ],
  },
  {
    label: "Work & results",
    items: [
      {
        q: "How soon will I see results?",
        a: "Paid campaigns can show early signals within weeks, while SEO and brand work build over a few months. We set realistic timelines in your proposal.",
      },
      {
        q: "How will you report progress?",
        a: "On a regular schedule, with the numbers that matter to your goals and plain-language notes on what we are changing next.",
      },
      {
        q: "What if a campaign isn't performing?",
        a: "We spot it early through ongoing monitoring, explain what is happening, and adjust creative, targeting or budget instead of waiting for the month to end.",
      },
      {
        q: "Do I own my accounts and assets?",
        a: "Yes. Ad accounts, analytics, creatives and websites stay yours. We work inside them and hand everything over if you ever leave.",
      },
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

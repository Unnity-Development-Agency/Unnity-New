"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import "./ai-video-hero.css";
import WorkVideos from "@/app/components/AigeneratedVideoparts/WorkVideos";

/* ---------------------------------------------------------------
   EDIT ONLY THIS PART.
   In any text:  **bold keyword**
---------------------------------------------------------------- */
const BADGE = "AI Video Production";

/* Two-tone heading: first line strong, second line softer */
const HEADING_TOP = "AI generated videos,";
const HEADING_REST = "produced like real films";

const PARAGRAPHS = [
  "Unnity is an **AI video production agency** that writes, directs and produces **AI generated videos** for brands: **AI ad films**, product videos and social-first reels, made without a crew, a location or a shoot day.",
  "Built on leading models like **Google Flow**, **Gemini** and Veo, every film moves from **text to video** concept to final edit, sound and voice-over under human direction. Beauty, automotive, education, fintech and FMCG brands use our **AI video ads** to test ideas faster and scale across Instagram, YouTube and Meta.",
];

/* Bottom bar, right side. One line each, so keep them short. Placeholder numbers: replace with your real ones */
const FACTS = [
  { value: "2–5 days", label: "turnaround" },
  { value: "0", label: "shoot days" },
  { value: "3", label: "formats per film" },
  { value: "4K", label: "delivery" },
];

/* Bottom bar, left side: the formats people search for */
const FORMATS = [
  "Ad films",
  "Product videos",
  "Explainers",
  "UGC videos",
  "Brand films",
  "Social reels",
];

/* Shown as badges under the frames. Only list tools you actually use. */
const MODELS = ["Google Flow", "Gemini", "Veo", "Runway", "Kling", "Seedance"];

const STAGES = ["Script", "Storyboard", "Generate", "Edit", "Deliver"];
const REEL_SECONDS = 15;

/* Drop your showreel here (e.g. "/videos/ai-reel.mp4") to replace the 16:9 placeholder frame */
const VIDEO_SRC = "/AiVideos/Cupid2.webm";
const VIDEO_POSTER = null;

const FONT =
  "'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const pad = (n) => String(n).padStart(2, "0");

function Rich({ text }) {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith("**") ? (
        <strong key={i} className="font-semibold text-[#2A1650]">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <span key={i}>{part}</span>
      ),
    );
}

/* Thin twisted ribbons drifting behind everything (same motif as the clients section and footer) */
function Ribbons() {
  const paths = useMemo(() => {
    const ribbons = [
      {
        y: 210,
        amp: 70,
        wave: 820,
        phase: 0.6,
        strands: 9,
        gap: 6,
        twist: 520,
      },
      {
        y: 500,
        amp: 60,
        wave: 900,
        phase: 3.4,
        strands: 8,
        gap: 6,
        twist: 580,
      },
    ];
    const out = [];
    ribbons.forEach((r) => {
      for (let s = 0; s < r.strands; s++) {
        const offset = s - (r.strands - 1) / 2;
        let d = "";
        for (let x = 0; x <= 1950; x += 20) {
          const centre =
            r.y + Math.sin((x / r.wave) * Math.PI * 2 + r.phase) * r.amp;
          const spread =
            offset * r.gap * Math.cos((x / r.twist) * Math.PI * 2 + r.phase);
          d += `${x === 0 ? "M" : "L"}${x} ${(centre + spread).toFixed(1)} `;
        }
        out.push(d);
      }
    });
    return out;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="avh-drift absolute inset-y-0 left-0 w-[125%]">
        <svg
          viewBox="0 0 1950 700"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {paths.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#2A1650"
              strokeOpacity="0.1"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

const shell =
  "overflow-hidden rounded-[2px] border border-black/10 shadow-[0_24px_48px_-24px_rgba(23,23,26,0.45)]";

function RatioChip({ children }) {
  return (
    <span className="absolute left-2 top-2 rounded-[2px] bg-black/45 px-1.5 py-0.5 text-[10px] font-medium tracking-[0.08em] text-white/80">
      {children}
    </span>
  );
}

/* Right side: a 16:9 frame and a 9:16 frame, equal height and aligned, with a prompt bar underneath */
function Visual() {
  const [t, setT] = useState(0); // 0 → 1, one pass of the reel

  useEffect(() => {
    if (VIDEO_SRC) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(0.5);
      return;
    }
    const id = setInterval(() => setT((v) => (v + 0.1 / 12) % 1), 100);
    return () => clearInterval(id);
  }, []);

  const sec = Math.floor(t * REEL_SECONDS);

  return (
    <div className="mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0">
      <div className="flex gap-[2.6%]">
        {/* 16:9 */}
        <div className={`avh-frame relative aspect-video w-[74%] ${shell}`}>
          {VIDEO_SRC ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={VIDEO_SRC}
              poster={VIDEO_POSTER}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <>
              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-3.5 text-[10px] font-medium uppercase tracking-[0.12em] text-white/65">
                <span className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="avh-rec h-1.5 w-1.5 rounded-full bg-[#F2343E]"
                  />
                  AI gen · 4K
                </span>
                <span className="tabular-nums">
                  00:{pad(sec)} / 00:{pad(REEL_SECONDS)}
                </span>
              </div>

              <div className="absolute inset-0 grid place-items-center">
                <span aria-hidden="true" className="avh-play" />
              </div>

              <div
                className="absolute inset-x-4 bottom-4 flex gap-1"
                aria-hidden="true"
              >
                {STAGES.map((name, i) => {
                  const fill = Math.min(1, Math.max(0, t * STAGES.length - i));
                  return (
                    <div key={name} className="h-[3px] flex-1 bg-white/20">
                      <div
                        className="h-full bg-white transition-[width] duration-100 ease-linear"
                        style={{ width: `${fill * 100}%` }}
                      />
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* 9:16 (same height as the 16:9 frame) */}
        <div
          className={`avh-scene-b relative aspect-[9/16] w-[23.4%] ${shell}`}
          aria-hidden="true"
        >
          <RatioChip>9:16</RatioChip>
        </div>
      </div>

      {/* models */}
      <div className="mt-3 rounded-[2px] border border-[#E3DFEA] bg-white p-3 shadow-[0_1px_2px_rgba(23,23,26,0.04)]">
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6F677D]">
          Built with
        </p>
        <ul className="grid grid-cols-3 gap-2">
          {MODELS.map((m) => (
            <li
              key={m}
              className="truncate rounded-[2px] bg-[#17171A] px-2 py-1.5 text-center text-[10px] font-semibold uppercase tracking-[0.08em] text-white"
            >
              {m}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function AiVideoHero() {
  return (
    <section
      aria-labelledby="ai-video-heading"
      style={{ fontFamily: FONT, backgroundColor: "#F8F8F6" }}
      className="relative isolate overflow-hidden"
    >
      <Ribbons />
      <div aria-hidden="true" className="avh-sprockets avh-sprockets--top" />
      <div aria-hidden="true" className="avh-sprockets avh-sprockets--bottom" />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 md:pb-24">
        <div className="grid items-center gap-14 pb-12 pt-20 md:pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-14 lg:pt-28">
          {/* Left: the pitch */}
          <div
            className="avh-rise text-center lg:col-span-6 lg:text-left"
            style={{ "--d": "0ms" }}
          >
            <p className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#17171A]/15 bg-white py-1.5 pl-3 pr-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17171A]/75">
              {BADGE}
              <span className="avh-new">New</span>
            </p>

            <h1
              id="ai-video-heading"
              className="mt-6 text-[clamp(30px,3.2vw,46px)] font-normal leading-[1.1] tracking-[-0.02em]"
            >
              <span className="block text-[#2A1650]">{HEADING_TOP}</span>
              <span className="block text-[#2A1650]/55">{HEADING_REST}</span>
            </h1>

            <div className="mx-auto mt-6 max-w-[56ch] space-y-4 text-[14px] leading-[1.8] text-[#4F4860] lg:mx-0">
              {PARAGRAPHS.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-row items-center justify-center gap-2.5 sm:gap-3 lg:justify-start">
              <Link
                href="/contact"
                className="group inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#2A1650] px-3.5 py-3 text-[13px] font-medium text-white sm:gap-2 sm:px-6 sm:text-[14px] transition-colors duration-200 hover:bg-[#170c37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A1650]"
              >
                Brief us on a film
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                >
                  →
                </span>
              </Link>
              <Link
                href="/work/creative"
                className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-[#17171A]/25 px-3.5 py-3 text-[13px] font-medium text-[#17171A] sm:px-6 sm:text-[14px] transition-colors duration-200 hover:border-[#17171A] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17171A]"
              >
                See the work
              </Link>
            </div>
          </div>

          {/* Right: frames + prompt */}
          <div className="avh-rise lg:col-span-6" style={{ "--d": "140ms" }}>
            <Visual />
          </div>
        </div>

        {/* Bottom bar: formats on the left, quick facts on the right (one line on wide screens) */}
        <div className="flex flex-col items-center gap-5 border-t border-[#E3DFEA] py-5 min-[1280px]:flex-row min-[1280px]:justify-between min-[1280px]:gap-8">
          <div className="flex flex-col items-center gap-2 text-[13px] text-[#6F677D] min-[1280px]:flex-row min-[1280px]:gap-4">
            <span className="font-medium text-[#17171A]">AI video formats</span>
            <ul
              className="flex flex-wrap justify-center min-[1280px]:flex-nowrap"
              aria-label="AI video formats we produce"
            >
              {FORMATS.map((f) => (
                <li key={f} className="avh-fact whitespace-nowrap">
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <ul
            aria-label="Quick facts"
            className="grid w-full grid-cols-2 border-y border-[#E3DFEA] min-[1280px]:w-[560px] min-[1280px]:shrink-0 min-[1280px]:grid-cols-4 min-[1280px]:border-y-0 min-[1280px]:border-l"
          >
            {FACTS.map((f, i) => (
              <li
                key={f.label}
                className={[
                  "flex items-center justify-center gap-1.5 whitespace-nowrap px-3 py-3 text-[13px] text-[#6F677D] min-[1280px]:py-1",
                  i % 2 === 1 ? "border-l border-[#E3DFEA]" : "",
                  i > 1
                    ? "border-t border-[#E3DFEA] min-[1280px]:border-t-0"
                    : "",
                  i > 0
                    ? "min-[1280px]:border-l min-[1280px]:border-[#E3DFEA]"
                    : "min-[1280px]:border-l-0",
                ].join(" ")}
              >
                <span>
                  <strong className="font-semibold text-[#2A1650]">
                    {f.value}
                  </strong>{" "}
                  {f.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <WorkVideos />
    </section>
    // Imports components parts
  );
}

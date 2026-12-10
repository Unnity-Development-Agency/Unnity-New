"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* Placeholder reviews: replace names, brands and text with real client feedback.
   Add `image: "/clients/aarav.jpg"` to any entry to show a photo instead of initials. */
const REVIEWS = [
  {
    name: "Aarav Mehta",
    role: "Founder, Kora Skincare",
    tag: "Performance marketing",
    text: "Our cost per lead dropped by almost a third in the first two months. They explain every number in plain language, which is rare for an agency.",
  },
  {
    name: "Neha Kapoor",
    role: "Marketing Head, Brightline Realty",
    tag: "Social media",
    text: "They took over our social calendar and enquiries doubled. Reports land on time every week and nothing feels hidden.",
  },
  {
    name: "Rohit Sharma",
    role: "Director, Sharma Auto Group",
    tag: "Website & SEO",
    text: "The new site loads fast and ranks for the terms we actually care about. Enquiries coming from Google are up noticeably.",
  },
  {
    name: "Simran Kaur",
    role: "Co-founder, Threadly",
    tag: "E-commerce",
    text: "Ads, product pages and email, all handled by one team. Repeat orders grew and I stopped chasing three different vendors.",
  },
  {
    name: "Karan Malhotra",
    role: "CEO, Finlo",
    tag: "Brand creatives",
    text: "The creatives finally look like our brand. Our sales team says the leads from LinkedIn are far better qualified now.",
  },
  {
    name: "Ananya Iyer",
    role: "Owner, Saffron & Co.",
    tag: "Content",
    text: "Honest from day one. They told us what would not work before spending our budget, and that alone saved us money.",
  },
  {
    name: "Vikram Singh",
    role: "Founder, Orbit Fitness",
    tag: "Lead generation",
    text: "We opened two new branches this year, and a big part of the member growth came from their campaigns.",
  },
  {
    name: "Meera Nair",
    role: "Head of Growth, Lumen Learning",
    tag: "Performance marketing",
    text: "Quick replies, clear plans and no jargon. It feels like an in-house team, not an outside agency.",
  },
];

const BRAND = "#2A1650";

/* Background photo (shown black & white + darkened by the CSS below).
   Dummy corporate-team photo for now. When your own image is ready, put it in
   /public/images/ and change this to e.g. "/images/clients-bg.jpg". */
const BG_IMAGE =
  "https://k2digitalmarketing.com/assets/images/background/image-1.jpg";
const FONT =
  "'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

function Stars({ className = "" }) {
  return (
    <span className={`flex gap-0.75 ${className}`} aria-label="5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-3.25 w-3.25 fill-current"
          aria-hidden="true"
        >
          <path d="M10 1.6l2.5 5.6 6.1.6-4.6 4.1 1.4 6-5.4-3.2-5.4 3.2 1.4-6L1.4 7.8l6.1-.6L10 1.6z" />
        </svg>
      ))}
    </span>
  );
}

/* Thin twisted ribbons: bundles of fine parallel lines that pinch and flip like a ribbon */
function Ribbons({ layerRef }) {
  const paths = useMemo(() => {
    const ribbons = [
      {
        y: 210,
        amp: 70,
        wave: 820,
        phase: 0.4,
        strands: 10,
        gap: 7,
        twist: 520,
      },
      {
        y: 430,
        amp: 90,
        wave: 980,
        phase: 2.2,
        strands: 9,
        gap: 6,
        twist: 430,
      },
      {
        y: 650,
        amp: 60,
        wave: 760,
        phase: 4.1,
        strands: 10,
        gap: 7,
        twist: 600,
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
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-[130%] will-change-transform"
    >
      <svg
        viewBox="0 0 1950 800"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}

function ReviewCard({ r }) {
  return (
    <article className="flex h-80 w-[var(--cw)] shrink-0 snap-start flex-col justify-between rounded-xs border border-[#E8E5EC] bg-white p-6 shadow-[0_1px_2px_rgba(42,22,80,0.04),0_10px_28px_-14px_rgba(42,22,80,0.14)]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <Stars className="text-[#F4B223]" />
          <span className="truncate rounded-full bg-[#F1EDF8] px-2.5 py-1 text-[11px] font-medium text-[#54437F]">
            {r.tag}
          </span>
        </div>
        <p className="mt-5 text-[15px] leading-[1.65] text-[#3A3347]">
          {r.text}
        </p>
      </div>

      <div className="flex items-center gap-3 border-t border-[#EFECF4] pt-4">
        {r.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={r.image}
            alt=""
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1EDF8] text-[13px] font-semibold text-[#54437F]">
            {initials(r.name)}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold leading-tight text-[#2A1650]">
            {r.name}
          </p>
          <p className="mt-0.5 truncate text-[13px] leading-tight text-[#6F677D]">
            {r.role}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function ClientsSay() {
  const outerRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const ribbonRef = useRef(null);
  const barRef = useRef(null);
  const scrollerRef = useRef(null);
  const [dims, setDims] = useState({ vh: 800, shift: 0 });
  const [reduce, setReduce] = useState(false);
  const [compact, setCompact] = useState(false); // phones: no pinning, plain swipe row
  const flat = reduce || compact;

  /* Measure how far the track has to travel */
  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const mq = window.matchMedia("(max-width: 767px)");
    const onMq = () => setCompact(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const measure = () => {
      const sticky = stickyRef.current;
      const track = trackRef.current;
      if (!sticky || !track) return;
      setDims({
        vh: window.innerHeight,
        shift: Math.max(0, track.scrollWidth - sticky.clientWidth),
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  /* Scroll position → horizontal position. The page itself is never hijacked:
     a tall wrapper + sticky stage means vertical scrolling simply drives the row,
     and normal scrolling continues once the row reaches its end. */
  useEffect(() => {
    if (flat) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const outer = outerRef.current;
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!outer || !track || !sticky) return;
      const top = outer.getBoundingClientRect().top;
      const prog =
        dims.shift > 0 ? Math.min(1, Math.max(0, -top / dims.shift)) : 0;
      track.style.transform = `translate3d(${-prog * dims.shift}px,0,0)`;
      if (ribbonRef.current) {
        ribbonRef.current.style.transform = `translate3d(${-prog * 0.26 * sticky.clientWidth}px,0,0)`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${prog})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [dims, flat]);

  /* Phones / reduced motion: plain swipe row, bar follows the swipe */
  useEffect(() => {
    if (!flat) return;
    const sc = scrollerRef.current;
    if (trackRef.current) trackRef.current.style.transform = "";
    if (!sc) return;
    const onScroll = () => {
      const max = sc.scrollWidth - sc.clientWidth;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, sc.scrollLeft / max) : 0})`;
      }
    };
    onScroll();
    sc.addEventListener("scroll", onScroll, { passive: true });
    return () => sc.removeEventListener("scroll", onScroll);
  }, [flat]);

  return (
    <section
      ref={outerRef}
      aria-labelledby="clients-say-heading"
      style={{
        fontFamily: FONT,
        backgroundColor: "#17171A",
        height: flat ? undefined : dims.vh + dims.shift,
      }}
      className="relative"
    >
      {/* Fixed photo: stays put while the page scrolls, visible only inside this section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [clip-path:inset(0)]"
      >
        <div
          className="fixed inset-0 scale-105 bg-cover bg-center blur-[3px] grayscale brightness-[0.62] contrast-[1.1]"
          style={{ backgroundImage: `url(${BG_IMAGE})` }}
        />
        <div className="fixed inset-0 bg-[linear-gradient(to_bottom,rgba(20,20,24,0.62),rgba(20,20,24,0.5)_50%,rgba(20,20,24,0.72))]" />
      </div>

      <div
        ref={stickyRef}
        style={{ height: flat ? undefined : dims.vh }}
        className={
          flat
            ? "relative overflow-hidden py-12"
            : "sticky top-0 overflow-hidden"
        }
      >
        <Ribbons layerRef={ribbonRef} />

        <div className="relative flex h-full flex-col justify-center gap-8 md:gap-12">
          <header className="home-heading-surface mx-auto max-w-2xl px-5 text-center">
            <h2 id="clients-say-heading" className="text-[clamp(30px,3.2vw,46px)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
              Our clients say
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-white/65">
              Real words from the brands we’ve helped grow.
            </p>
          </header>

          <div
            ref={scrollerRef}
            className={
              flat
                ? "snap-x snap-mandatory scroll-pl-5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
                : ""
            }
          >
            <div
              ref={trackRef}
              className={[
                "flex w-max items-start gap-[var(--gap)] px-[var(--pad)] will-change-transform",
                "[--gap:16px] sm:[--gap:20px]",
                "[--pad:max(20px,calc((100vw_-_1280px)/2))]",
                "[--cw:82vw] sm:[--cw:calc((100vw_-_2*var(--pad)_-_var(--gap))/2)] lg:[--cw:calc((100vw_-_2*var(--pad)_-_3*var(--gap))/4)]",
              ].join(" ")}
            >
              {REVIEWS.map((r) => (
                <ReviewCard key={r.name} r={r} />
              ))}
            </div>
          </div>

          {
            <div className="mx-auto w-full max-w-[1280px] px-5">
              <div className="h-[2px] w-full bg-white/20">
                <div
                  ref={barRef}
                  className="h-full origin-left bg-white"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  );
}

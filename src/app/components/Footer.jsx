"use client";

import { cityPath } from "./services/cities";
import RouteLink from "./RouteLink";
import { useEffect, useMemo, useRef, useState } from "react";

/* ---------- Content ---------- */
const TAGLINE =
  "We empower brands with innovative marketing strategies to amplify growth and impact.";

const SERVICES = [
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Google Ads Agency", href: "/services/google-ads" },
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "SEO Optimization", href: "/services/seo-optimization" },
  { label: "Brand Consultation", href: "/services/brand-consultation" },
];

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "See Our Work", href: "/our-work" },
  { label: "Careers", href: "/careers" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Blog" },
];

/* Edit this list to the countries you actually serve (keep 6 so the columns line up). */
const COUNTRIES = [
  "India",
  "Australia",
  "United States",
  "United Kingdom",
  "Canada",
  "UAE",
];

import { CONTACT } from "./contact.mjs";

/* Put real profile URLs here. `bg` is the platform's own colour, shown after a click. */
const SOCIALS = [
  {
    name: "Instagram",
    href: "#",
    icon: "instagram",
    bg: "linear-gradient(45deg,#F58529 0%,#DD2A7B 45%,#8134AF 75%,#515BD4 100%)",
  },
  { name: "LinkedIn", href: "#", icon: "linkedin", bg: "#0A66C2" },
  { name: "Facebook", href: "#", icon: "facebook", bg: "#1877F2" },
  { name: "X", href: "#", icon: "x", bg: "#000000" },
];

/* Logo from /public/logo.png (same file the live site serves through next/image). */
const LOGO_SRC = "/images/unnity-footer-logo.png";

const FONT =
  "'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* ---------- Icons ---------- */
function Icon({ name, className = "h-[18px] w-[18px]" }) {
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (name) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          {...stroke}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          {...stroke}
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          {...stroke}
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "pin":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          {...stroke}
          aria-hidden="true"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "phone":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          {...stroke}
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "mail":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          {...stroke}
          aria-hidden="true"
        >
          <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    case "arrow":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          {...stroke}
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "up":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          {...stroke}
          aria-hidden="true"
        >
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      );
    default:
      return null;
  }
}

/* ---------- Thin twisted ribbons drifting behind the whole footer ---------- */
function Ribbons() {
  const paths = useMemo(() => {
    const ribbons = [
      {
        y: 130,
        amp: 50,
        wave: 760,
        phase: 0.8,
        strands: 9,
        gap: 6,
        twist: 480,
      },
      {
        y: 290,
        amp: 60,
        wave: 900,
        phase: 3.1,
        strands: 8,
        gap: 6,
        twist: 560,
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
      <div className="ft-anim absolute inset-y-0 left-0 w-[125%] animate-[ftDrift_40s_ease-in-out_infinite_alternate]">
        <svg
          viewBox="0 0 1950 420"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {paths.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#FFFFFF"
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

/* ---------- Small pieces ---------- */
function FooterLink({ href, children }) {
  if (!href) {
    return <span className="inline-block py-1.5 text-[14px] leading-[1.5] text-white/65">{children}</span>;
  }
  return (
    <RouteLink
      href={href}
      className="group relative inline-block py-1.5 text-[14px] leading-[1.5] text-white/65 outline-none transition-colors duration-300 hover:text-white focus-visible:text-white"
    >
      <span className="relative inline-block">
        {children}
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white/80 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none ${EASE}`}
        />
        {/* arrow sits outside the text so it never shifts the alignment */}
        <Icon
          name="arrow"
          className={`absolute left-full top-1/2 ml-2 h-3.5 w-3.5 -translate-x-2 -translate-y-1/2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none ${EASE}`}
        />
      </span>
    </RouteLink>
  );
}

function ColumnTitle({ children }) {
  return (
    <h3 className="mb-2 text-[12px] font-medium uppercase tracking-[0.14em] text-white/45">
      {children}
    </h3>
  );
}

/* Click → flips smoothly around its vertical axis and settles in the platform's own colour. Click again to undo. */
function SocialButton({ s }) {
  const [on, setOn] = useState(false);
  const [spin, setSpin] = useState(0);

  const click = (e) => {
    if (s.href === "#") e.preventDefault(); // placeholder link: just play the effect
    setOn((v) => !v);
    setSpin((n) => n + 1);
  };

  return (
    <li style={{ perspective: "600px" }}>
      <a
        href={s.href}
        onClick={click}
        aria-label={s.name}
        target="_blank"
        rel="noopener noreferrer"
        className={[
          "ft-anim relative flex h-11 w-11 items-center justify-center rounded-[2px] border transition-[border-color,color,background-color,transform] duration-500 motion-reduce:transition-none",
          on
            ? "border-white/20 text-white"
            : "border-white/15 text-white/80 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#160B30]",
        ].join(" ")}
        style={{
          animation: spin
            ? `${spin % 2 ? "ftFlipA" : "ftFlipB"} 0.9s cubic-bezier(0.22,1,0.36,1)`
            : undefined,
        }}
      >
        <span
          aria-hidden="true"
          className="absolute -inset-px rounded-[2px] transition-opacity duration-700 motion-reduce:transition-none"
          style={{ background: s.bg, opacity: on ? 1 : 0 }}
        />
        <Icon name={s.icon} className="relative h-[18px] w-[18px]" />
      </a>
    </li>
  );
}

function ContactItem({ icon, children }) {
  return (
    <li className="flex flex-col items-center gap-1.5 text-center lg:flex-row lg:items-start lg:gap-3 lg:text-left">
      <Icon
        name={icon}
        className="h-4 w-4 shrink-0 text-white/45 lg:mt-[3px]"
      />
      <div className="leading-[1.6]">{children}</div>
    </li>
  );
}

/* ---------- Footer ---------- */
export default function Footer({ city, country, serviceNavigation }) {
  const services = serviceNavigation
    ? [...serviceNavigation.related.map(item => ({ label: item.name, href: item.href })),
        ...SERVICES.filter(item => !serviceNavigation.related.some(r => r.href === item.href) && !item.href.endsWith("/"+serviceNavigation.slug))].slice(0,6)
    : SERVICES;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      );
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);

  /* staggered fade-up once the footer scrolls into view */
  const rv = (i, extra = "") => ({
    className: `${extra} transition-[opacity,transform] duration-700 motion-reduce:transition-none ${EASE} ${
      inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
    }`,
    style: { transitionDelay: `${i * 90}ms` },
  });

  return (
    <footer
      ref={ref}
      style={{ fontFamily: FONT, backgroundColor: "var(--service-shell, #160B30)" }}
      className="relative isolate overflow-hidden text-white"
    >
      <style>{`
        @keyframes ftDrift{from{transform:translateX(0)}to{transform:translateX(-14%)}}
        @keyframes ftPulse{0%{transform:scale(1);opacity:.7}100%{transform:scale(2.6);opacity:0}}
        @keyframes ftFlipA{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
        @keyframes ftFlipB{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
        @media (prefers-reduced-motion: reduce){.ft-anim{animation:none!important}}
      `}</style>

      <Ribbons />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Brand row */}
        <div
          {...rv(
            0,
            "flex flex-col items-center gap-5 pb-8 pt-10 text-center md:flex-row md:justify-between md:pt-12 md:text-left",
          )}
        >
          <div className="flex flex-col items-center gap-3 md:items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO_SRC}
              alt="Unnity"
              className="h-16 w-auto brightness-0 invert transition-[filter] duration-500 motion-reduce:transition-none"
            />
            <p className="max-w-[340px] text-[14px] leading-relaxed text-white/65">
              {TAGLINE}
            </p>
          </div>
          <ul className="flex gap-2.5">
            {SOCIALS.map((s) => (
              <SocialButton key={s.name} s={s} />
            ))}
          </ul>
        </div>

        {/* 4 equal columns (2 + 2 on phones) */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 py-8 text-center lg:grid-cols-4 lg:gap-x-8 lg:text-left">
          <div {...rv(1)}>
            <ColumnTitle>Services</ColumnTitle>
            <ul>
              {services.map((s) => (
                <li key={s.label}>
                  <FooterLink href={cityPath(city, s.href.split("/").pop(), country)}>{s.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div {...rv(2)}>
            <ColumnTitle>Quick Links</ColumnTitle>
            <ul>
              {LINKS.map((l) => (
                <li key={l.label}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div {...rv(3)}>
            <ColumnTitle>Served Countries</ColumnTitle>
            <ul>
              {serviceNavigation ? [
                { name: country ? (country === "united-arab-emirates" ? "UAE" : serviceNavigation.current) : "India", country, cities: serviceNavigation.places.map(p => p.city) },
                ...serviceNavigation.destinations,
              ].map(market => (
                <li key={market.name}>
                  <details className="text-[14px] text-white/75">
                    <summary className="cursor-pointer py-1.5 hover:text-white">{market.name}</summary>
                    <ul className="max-h-48 overflow-auto pl-4">
                      {market.cities.map(place => <li key={place}>
                        <RouteLink className="block py-1.5 hover:text-white" href={cityPath(place, serviceNavigation.slug, market.country)}>{place}</RouteLink>
                      </li>)}
                    </ul>
                  </details>
                </li>
              )) : COUNTRIES.map((c) => (
                <li key={c}>
                  <span className="inline-block py-1.5 text-[14px] leading-[1.5] text-white/65">
                    {c}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div {...rv(4)}>
            <ColumnTitle>Contact Us</ColumnTitle>
            <ul className="mt-2 space-y-4 text-[14px] text-white/65">
              <ContactItem icon="pin">
                <address className="not-italic">{CONTACT.address}</address>
              </ContactItem>
              <ContactItem icon="phone">
                <a
                  href={CONTACT.phoneHref}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {CONTACT.phone}
                </a>
              </ContactItem>
              <ContactItem icon="mail">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="break-all transition-colors duration-300 hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </ContactItem>
            </ul>

            {time && (
              <p className="mt-4 flex items-center justify-center gap-2.5 text-[12px] text-white/45 lg:justify-start">
                <span className="relative flex h-2 w-2">
                  <span className="ft-anim absolute inset-0 animate-[ftPulse_2.2s_ease-out_infinite] rounded-full bg-white/70" />
                  <span className="relative h-2 w-2 rounded-full bg-white" />
                </span>
                New Delhi · {time} IST
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-4 sm:flex-row">
          <p className="text-center text-[13px] text-white/50">
            © 2026 Unnity. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2.5 text-[13px] text-white/60 transition-colors duration-300 hover:text-white"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#160B30]">
              <Icon
                name="up"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

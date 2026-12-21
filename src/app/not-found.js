import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./not-found.css";

export const metadata = {
  title: "Page not found",
  description: "This page is not available. Explore Unnity Media’s services or return home.",
};

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="not-found-page">
      <div className="not-found-art" aria-hidden="true">
        <svg viewBox="0 0 760 350" fill="none">
          <defs>
            <linearGradient id="lost-number" x1="100" y1="70" x2="500" y2="330" gradientUnits="userSpaceOnUse">
              <stop stopColor="#a28ab9" /><stop offset=".5" stopColor="#674880" /><stop offset="1" stopColor="#38204f" />
            </linearGradient>
            <radialGradient id="lost-planet" cx=".3" cy=".22" r=".85">
              <stop stopColor="#faf3ff" /><stop offset=".45" stopColor="#e1d1f1" /><stop offset="1" stopColor="#a487bf" />
            </radialGradient>
            <linearGradient id="lost-land" x1="290" y1="80" x2="470" y2="270" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b197c9" /><stop offset="1" stopColor="#72518e" />
            </linearGradient>
            <clipPath id="lost-globe-clip"><circle cx="380" cy="169" r="105" /></clipPath>
          </defs>
          <ellipse className="lost-shadow" cx="380" cy="315" rx="210" ry="13" fill="#66457d" opacity=".08" />
          <g className="lost-stars" fill="#b49ac8">
            <circle cx="208" cy="53" r="3" /><circle cx="557" cy="287" r="3" /><circle cx="622" cy="85" r="2" />
            <path d="M124 110v14m-7-7h14M552 45v18m-9-9h18M224 278v14m-7-7h14" stroke="#b49ac8" strokeWidth="2" strokeLinecap="round" />
          </g>
          <text x="90" y="267" fill="url(#lost-number)" fontSize="255" fontWeight="500" letterSpacing="-15">4</text>
          <text x="511" y="267" fill="url(#lost-number)" fontSize="255" fontWeight="500" letterSpacing="-15">4</text>
          <g className="lost-globe">
            <circle cx="380" cy="169" r="105" fill="url(#lost-planet)" />
            <g clipPath="url(#lost-globe-clip)">
              <g stroke="#fff" strokeOpacity=".4">
                <ellipse cx="380" cy="169" rx="56" ry="105" /><ellipse cx="380" cy="169" rx="105" ry="43" />
                <path d="M275 169h210M380 64v210" />
              </g>
              <g fill="url(#lost-land)" opacity=".8">
                <path d="m306 98 34-17 23 11 2 24-17 8-7 24-22 8-16-18-19-6 3-22Z" />
                <path d="m339 157 27 9 18 22-10 18-3 26-18 25-11-14 3-29-14-23Z" />
                <path d="m409 90 31 6 35 30-8 19-29-5-12 23-19-4-10-23 9-13-11-15Z" />
                <path d="m411 169 23 7 8 29-20 24-15-17-8-27Zm42 62 26 2 8 16-31 9-9-13Z" />
              </g>
            </g>
            <circle cx="380" cy="169" r="105" stroke="#fff" strokeOpacity=".6" />
          </g>
          <ellipse cx="380" cy="174" rx="164" ry="45" transform="rotate(-24 380 174)" stroke="#a78abb" strokeWidth="1.3" strokeDasharray="4 7" opacity=".6" />
          <g className="lost-explorer">
            <path d="m503 71 30-10 16 21-31 10Z" fill="#8c70a6" stroke="#fff" />
            <path d="m554 99 30-10 16 21-31 10Z" fill="#8c70a6" stroke="#fff" />
            <path d="m517 76 20-6m31 32 20-6m-63-23 8 11m43 11 8 11" stroke="#d9c8e8" />
            <path d="m531 81 38 21" stroke="#5d4278" strokeWidth="5" />
            <rect x="531" y="70" width="27" height="37" rx="8" transform="rotate(-24 531 70)" fill="#faf7ff" stroke="#b49ac8" strokeWidth="2" />
            <circle cx="549" cy="81" r="7" fill="#8d6caf" />
            <path d="m548 59 3-14m-8 0q8-7 16 0" stroke="#8d6caf" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </div>
      <div className="not-found-copy">
        <p className="not-found-eyebrow">404 / A little off course</p>
        <h1>This page is still<br />out of reach.</h1>
        <p>The link may have moved, or this page isn’t ready yet.<br />Let’s get you somewhere useful.</p>
        <div className="not-found-actions">
          <Link href="/" className="primary-cta"><ArrowLeft size={17} aria-hidden="true" />Back to home</Link>
          <Link href="/Services" className="not-found-services">Explore our services<ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
      <span className="not-found-signature">Good ideas travel far. Let’s find yours.</span>
    </main>
  );
}

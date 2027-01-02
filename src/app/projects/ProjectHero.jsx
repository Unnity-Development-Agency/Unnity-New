"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import catalogue from "../components/showcase/showcase-data.json";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import "./project-hero.css";

const previews = ["CupidShow", "DonmillerShow", "architecture", "TheCoreShow", "KurjalawShow", "skincare"];
const featured = catalogue.projects.filter(item => item.scrollPreview && item.liveUrl && !item.isConcept);
const imageFor = item => item.thumbnail.replace("/shocaseimg/", "/projects/");

// Offset adjacent rows and vary the order without requesting more images.
const rows = [
  [96, [0, 1, 2, 3, 4, 5]],
  [112, [2, 4, 5, 0, 3, 1]],
  [90, [5, 3, 0, 1, 2, 4]],
  [104, [1, 2, 4, 5, 0, 3]],
  [98, [3, 5, 1, 4, 2, 0]],
];

export default function ProjectHero() {
  for (const name of previews) preload(`/projects/${name}.webp`, { as: "image" });
  const hero = useRef(null);
  const touch = useRef(null);
  const [current, setCurrent] = useState(0);
  const active = featured[current];
  function step(direction) {
    setCurrent(i => (i + direction + featured.length) % featured.length);
  }

  useEffect(() => {
    const root = hero.current;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver(([entry]) => {
      root.classList.toggle("offscreen", !entry.isIntersecting);
    });
    observer.observe(root);
    function shift() {
      if (!motion.matches || window.scrollY > root.offsetHeight) return;
      root.style.setProperty("--travel", window.scrollY * 0.16 + "px");
    }
    shift();
    window.addEventListener("scroll", shift, { passive: true });
    return () => {
      window.removeEventListener("scroll", shift);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={hero} className="project-hero" aria-labelledby="projects-title">
      <h1 id="projects-title">Selected Projects</h1>
      <div className="project-viewer" role="group" aria-label="Featured websites"
        onKeyDown={event => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}>
        <div className="project-deck"
          onTouchStart={event => { touch.current = event.touches[0]; }}
          onTouchEnd={event => {
            if (!touch.current) return;
            const dx = event.changedTouches[0].clientX - touch.current.clientX;
            const dy = event.changedTouches[0].clientY - touch.current.clientY;
            if (Math.abs(dx) > Math.max(38, Math.abs(dy))) step(dx < 0 ? 1 : -1);
            touch.current = null;
          }}>
          {featured.map((item, i) => {
            const offset = (i - current + featured.length) % featured.length;
            const position = offset === 0 ? "front" : offset === 1 ? "right" : offset === featured.length - 1 ? "left" : "back";
            return (
              <div key={item.id} className="project-print" data-position={position}
                style={{ backgroundImage: 'url("' + imageFor(item) + '")' }}>
                {position === "front" ? (
                  <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={"Visit " + item.brand + " website"} />
                ) : position !== "back" && (
                  <button type="button" tabIndex={-1} aria-label={"Preview " + item.brand} onClick={() => step(position === "right" ? 1 : -1)} />
                )}
              </div>
            );
          })}
        </div>
        <div className="project-caption">
          <button type="button" aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
          <div aria-live="polite" aria-atomic="true">
            <a href={active.liveUrl} target="_blank" rel="noopener noreferrer">{active.brand} <ArrowUpRight size={17} /></a>
            <p>{active.title}</p>
          </div>
          <button type="button" aria-label="Next project" onClick={() => step(1)}><ArrowRight size={20} /></button>
        </div>
      </div>
      <a className="project-browse" href="#showcase">All projects <ArrowDown size={16} /></a>
      <div className="project-wall" aria-hidden="true">
        <div className="project-wall-inner">
          {rows.map(([seconds, order], row) => (
            <div className="project-row" key={row}>
              <div className="project-loop" style={{ animationDuration: seconds + "s", animationDelay: row % 2 ? -seconds / 12 + "s" : "0s" }}>
                {[...order, ...order].map((index, i) => (
                  <div key={i} style={{ backgroundImage: `url("/projects/${previews[index]}.webp")` }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

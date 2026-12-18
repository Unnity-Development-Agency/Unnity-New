"use client";

import { useEffect, useRef } from "react";
import "./solution-showcase.css";
import "./solution-previews.css";

function LetterTitle({ title }) {
  const words = title.split(" ");
  return (
    <h3 aria-label={title}>
      {words.map((word, i) => {
        const start = words.slice(0, i).join(" ").length;
        return (
          <span key={i} aria-hidden="true">
            <span className="solution-word">
              {Array.from(word, (letter, j) => (
                <span key={j} style={{ "--delay": (start + j) / title.length }}>{letter}</span>
              ))}
            </span>{" "}
          </span>
        );
      })}
    </h3>
  );
}

export default function SolutionShowcase({ items, intro }) {
  const root = useRef(null);
  useEffect(() => {
    const host = root.current;
    const stage = host.querySelector(".solution-stage");
    const viewport = host.querySelector(".solution-window");
    const list = host.querySelector(".solution-list");
    const slides = [...host.querySelectorAll(".solution-slide")];
    const rows = [...list.querySelectorAll("article")];
    const tabs = [...host.querySelectorAll(".solution-tabs button")];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let active = 0, frame = 0, visible = false, offsets = [], travel = 0;
    const reel = host.querySelector("video");
    function syncReel() {
      if (!reel) return;
      if (visible && !document.hidden && !motion.matches && slides[active].contains(reel)) {
        reel.play().catch(() => {});
      } else reel.pause();
    }

    function update() {
      frame = 0;
      if (!host.hasAttribute("data-scroll")) return;
      const position = stage.getBoundingClientRect().top - host.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(position, travel));
      const row = Math.max(0, offsets.findLastIndex(top => progress >= top));
      const distance = (offsets[row + 1] ?? travel) - offsets[row];
      const t = distance ? (progress - offsets[row]) / distance : 0;
      const y = offsets[row] + distance * t * t * (3 - 2 * t);
      list.style.transform = `translate3d(0,${-y}px,0)`;
      let next = 0;
      offsets.forEach((top, i) => {
        const delta = y - top;
        if (i > 0 && y >= offsets[i - 1] + Math.min(80, (top - offsets[i - 1]) * .46)) next = i;
        const value = Math.max(0, Math.min(1, delta / 49)).toFixed(3);
        const fade = Math.max(0, Math.min(1, (delta - 15) / 72)).toFixed(3);
        if (rows[i].style.getPropertyValue("--fade") !== fade) rows[i].style.setProperty("--fade", fade);
        if (rows[i].style.getPropertyValue("--lift") !== value) rows[i].style.setProperty("--lift", value);
      });
      if (active !== next) {
        tabs[active].removeAttribute("aria-current");
        tabs[next].setAttribute("aria-current", "true");
        slides[active].classList.remove("is-current");
        rows[active].removeAttribute("data-current");
        slides[next].classList.add("is-current");
        rows[next].setAttribute("data-current", "");
        active = next;
        syncReel();
        host.querySelector(".solution-finish").hidden = next !== rows.length - 1;
      }
    }
    function measure() {
      syncReel();
      host.toggleAttribute("data-scroll", !motion.matches && innerHeight > 570);
      if (!host.hasAttribute("data-scroll")) {
        host.style.removeProperty("height");
        viewport.style.removeProperty("min-height");
        list.style.removeProperty("transform");
        rows.forEach(row => row.removeAttribute("style"));
        return;
      }
      offsets = rows.map(row => row.offsetTop);
      viewport.style.minHeight = `${Math.max(...rows.map(row => row.offsetHeight), rows.at(-1).offsetHeight + 58) + 12}px`;
      travel = offsets.at(-1);
      host.style.height = `${stage.offsetHeight + travel}px`;
      update();
    }
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(update);
    }
    function navigate(event) {
      const index = tabs.indexOf(event.currentTarget);
      const top = window.scrollY + host.getBoundingClientRect().top - parseFloat(getComputedStyle(stage).top);
      window.scrollTo({ top: top + offsets[index], behavior: "smooth" });
    }
    tabs.forEach(tab => tab.addEventListener("click", navigate));
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncReel();
      schedule();
    });
    observer.observe(host);
    const resize = new ResizeObserver(measure);
    rows.forEach(row => resize.observe(row));
    resize.observe(stage);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", syncReel);
    motion.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      reel?.pause();
      document.removeEventListener("visibilitychange", syncReel);
      tabs.forEach(tab => tab.removeEventListener("click", navigate));
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, [items]);

  return (
    <div ref={root} className="solution-showcase">
      <div className="solution-stage">
        <header className="solution-heading">
          <h2 id="solutions-heading">What We Can Create</h2>
          <p>{intro}</p>
        </header>
        <div className="solution-tabs" role="group" aria-label="Jump to a service">
          {items.map(({ title, label }, i) => <button type="button" key={title} aria-label={title} aria-current={i === 0 ? "true" : undefined}><span>{label || title}</span></button>)}
        </div>
        <div className="solution-panels">
        <div className="solution-media" aria-hidden="true">
          {items.map(({ title, preview, type }, index) => (
            <div key={title} className={`solution-slide${index === 0 ? " is-current" : ""}`}>
              <div className={`solution-art visual-${type}`}>{preview}</div>
            </div>
          ))}
        </div>
        <div className="solution-window">
          <div className="solution-list">
            {items.map(({ title, text }, index) => (
              <article key={title} data-current={index === 0 ? "" : undefined}>
                <span className="solution-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <LetterTitle title={title} />
                <p>{text}</p>
              </article>
            ))}
            <a className="solution-finish" href="#service-enquiry" hidden>Discuss your project ↗</a>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

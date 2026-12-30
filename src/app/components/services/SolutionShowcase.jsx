"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Layers, Pause, Play } from "lucide-react";
import "./solution-showcase.css";
import "./solution-previews.css";

const interval = 15000;
const number = value => String(value).padStart(2, "0");

export default function SolutionShowcase({ name, items, intro, question, heading, label, menuLabel }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const stage = useRef(null);
  const picker = useRef(null);
  const trigger = useRef(null);
  const swipe = useRef(null);
  const running = visible && !open && !paused;

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(motion.matches);
    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .35;
      syncVisibility();
    }, { threshold: .35 });
    observer.observe(stage.current);
    syncMotion();
    document.addEventListener("visibilitychange", syncVisibility);
    motion.addEventListener("change", syncMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((active + 1) % items.length), interval);
    return () => clearTimeout(timer);
  }, [active, running, items.length]);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!picker.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function closeMenu() {
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }

  function navigate(event) {
    if (!open) return;
    if (event.key === "Escape") {
      closeMenu();
      return;
    }
    const options = [...picker.current.querySelectorAll(".solution-menu button")];
    const current = options.indexOf(event.target);
    const next = {
      ArrowDown: (current + 1) % items.length,
      ArrowUp: current <= 0 ? items.length - 1 : current - 1,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    options[next].focus();
  }

  function finishSwipe(event) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) < Math.max(44, Math.abs(dy) * 1.5)) return;
    setPaused(true);
    setActive(index => (index - Math.sign(dx) + items.length) % items.length);
  }

  return (
    <div className="svc-container">
      <header className="svc-section-top">
        <p className="svc-eyebrow">{label || "Our solutions"}</p>
        <h2 id="solutions-heading">{heading || name + " solutions"}</h2>
        <p>{question && <strong className="solution-question">{question} </strong>}{intro}</p>
      </header>
      <div ref={stage} className="solution-stage" style={{ "--duration": interval + "ms" }}>
        <div className="solution-controls">
          <div className="solution-picker" ref={picker} onKeyDown={navigate}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
            <button ref={trigger} type="button" className="solution-trigger" aria-expanded={open}
              aria-controls="solution-menu" onClick={() => setOpen(value => !value)}>
              <Layers size={16} aria-hidden="true" /> {menuLabel || "All solutions"} <ChevronDown size={15} aria-hidden="true" />
            </button>
            <div className="solution-menu" id="solution-menu" hidden={!open} data-lenis-prevent>
              {items.map(({ title, question }, index) => (
                <button type="button" key={title} aria-pressed={index === active}
                  onClick={() => { setActive(index); setPaused(true); closeMenu(); }}>
                  <span>{number(index + 1)}</span>
                  <strong>{title}{question && <small>{question}</small>}</strong>
                  {index === active && <Check size={16} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </div>
          <div className="solution-position" aria-hidden="true">
            {number(active + 1)}
            <span key={active} data-running={running} />
            {number(items.length)}
          </div>
          <button className="solution-pause" type="button" aria-label={paused ? "Play solutions" : "Pause solutions"}
            onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
        <div className="solution-descriptions" aria-live={running ? "off" : "polite"}>
          {items.map(({ title, text, question, answer, local, source }, index) => (
            <article className="solution-copy" inert={active !== index} key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              {question && <div className="solution-answer">
                <h4>{question}</h4>
                <p>{answer}</p>
                {local && <p>{local}</p>}
              </div>}
              {source && (
                <a className="ad-study-source" href={source.href} target="_blank" rel="noopener noreferrer"
                  aria-label={(source.label || source.brand + " case study by " + source.publisher + ". " + source.summary) + ". Opens in a new tab."}>
                  {source.label || source.brand + " case study by " + source.publisher} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
        <a href="#service-enquiry" className="primary-cta">Discuss your project <ArrowUpRight size={17} aria-hidden="true" /></a>
        <div className="solution-media" aria-hidden="true"
          onTouchStart={event => { swipe.current = event.touches.length === 1 ? event.touches[0] : null; }}
          onTouchEnd={finishSwipe}>
          {items.map(({ title, type, preview }, index) => (
            <div key={title} className={`solution-art visual-${type}${active === index ? " is-current" : ""}`}
              inert={active !== index}>{type === "mobile" ? preview : <div className="solution-laptop"><div className="solution-laptop-lid"><span className="solution-laptop-camera" /><div className="solution-laptop-display">{preview}</div></div><div className="solution-laptop-base"><span /></div><div className="solution-laptop-shadow" /></div>}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

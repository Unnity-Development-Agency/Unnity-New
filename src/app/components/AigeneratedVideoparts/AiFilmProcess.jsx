"use client";

import { useEffect, useRef } from "react";
import "./ai-film-process.css";

import { STEPS } from "./production.mjs";

const clamp = value => Math.max(0, Math.min(1, value));
const ease = value => value * value * (3 - 2 * value);
const SCENES = [
  { id: 10395, position: "50% 50%" },
  { id: 29984, position: "50% 50%" },
  { id: 799, position: "55% 50%" },
  { id: 44071, position: "55% 50%" },
  { id: 2860, position: "50% 50%" },
];

import filmText from "./film-text.json";

export default function AiFilmProcess({ copy = {} }) {
  const root = useRef(null);
  const viewport = useRef(null);
  const stars = useRef(null);
  const steps = useRef([]);
  const buttons = useRef([]);
  const progressBar = useRef(null);
  const scenes = useRef([]);

  useEffect(() => {
    const section = root.current;
    const sceneElements = scenes.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let travel = 1;
    let observer;
    let activeScene = -1;
    let playing = false;

    function syncScene(index) {
      const canPlay = visible && !document.hidden && !preference.matches && !navigator.connection?.saveData;
      if (activeScene === index && playing === canPlay) return;
      activeScene = index;
      playing = canPlay;
      sceneElements.forEach((video, sceneIndex) => {
        const selected = sceneIndex === index;
        video.dataset.active = String(selected);
        if (selected && canPlay) {
          if (!video.getAttribute("src")) video.src = `https://assets.mixkit.co/videos/${SCENES[index].id}/${SCENES[index].id}-720.mp4`;
          video.play().catch(() => {});
        } else video.pause();
      });
    }

    function draw() {
      frame = 0;
      if (!section.dataset.enhanced) return;
      const progress = clamp(-section.getBoundingClientRect().top / travel);
      // Keep the final stage readable while the sticky section leaves the screen.
      const position = Math.min(progress * STEPS.length, STEPS.length - 0.45);
      syncScene(Math.min(Math.floor(position), STEPS.length - 1));
      steps.current.forEach((element, index) => {
        const local = position - index;
        const inRange = local >= 0 && local < 1;
        const entering = ease(clamp(local / 0.24));
        const leaving = ease(clamp((local - 0.7) / 0.3));
        element.style.opacity = inRange ? String((0.18 + entering * 0.82) * (1 - leaving)) : "0";
        element.style.visibility = inRange ? "visible" : "hidden";
        element.style.transform = `translate3d(0, ${(1 - entering) * 70 - leaving * 28}px, 0) scale(${0.55 + entering * 0.45 + leaving * 0.45})`;
        const selected = index === Math.min(Math.floor(position), STEPS.length - 1);
        buttons.current[index]?.setAttribute("aria-current", selected ? "step" : "false");
        buttons.current[index]?.style.setProperty("--step-progress", String(clamp(local)));
      });
      stars.current.style.transform = `translate3d(0, ${-progress * 35}px, 0) scale(${1 + progress * 0.08})`;
      progressBar.current.style.transform = `scaleX(${progress})`;
    }

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }

    function configure() {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      if (preference.matches || window.innerHeight < 560) {
        visible = false;
        syncScene(0);
        delete section.dataset.enhanced;
        steps.current.forEach(element => { element.style.removeProperty("opacity"); element.style.removeProperty("visibility"); element.style.removeProperty("transform"); });
        stars.current.style.removeProperty("transform");
        return;
      }
      section.dataset.enhanced = "true";
      travel = Math.max(1, section.offsetHeight - viewport.current.offsetHeight);
      observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncScene(Math.max(0, activeScene)); schedule(); }, { threshold: 0 });
      observer.observe(section);
      draw();
    }

    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", configure);
    preference.addEventListener("change", configure);
    const visibilityChange = () => syncScene(Math.max(0, activeScene));
    document.addEventListener("visibilitychange", visibilityChange);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", configure);
      preference.removeEventListener("change", configure);
      document.removeEventListener("visibilitychange", visibilityChange);
      sceneElements.forEach(video => video?.pause());
      delete section.dataset.enhanced;
    };
  }, []);

  function goToStep(index) {
    const section = root.current;
    if (!section.dataset.enhanced) {
      steps.current[index].scrollIntoView({ block: "center", behavior: "instant" });
      return;
    }
    const travel = section.offsetHeight - viewport.current.offsetHeight;
    window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + travel * (index + 0.4) / STEPS.length, behavior: "smooth" });
  }

  return (
    <section ref={root} className="ai-film-process" aria-labelledby="ai-process-heading" style={{ "--process-steps": STEPS.length }}>
      <div ref={viewport} className="ai-process-viewport">
        <div className="ai-process-scenes" aria-hidden="true">{SCENES.map((scene, index) => <video key={scene.id} ref={element => { scenes.current[index] = element; }} poster={`https://assets.mixkit.co/videos/${scene.id}/${scene.id}-thumb-720-0.jpg`} style={{ objectPosition: scene.position }} data-active={index === 0 ? "true" : "false"} muted loop playsInline preload="none" tabIndex={-1} />)}</div>
        <div className="ai-process-space" ref={stars} aria-hidden="true">
          {Array.from({ length: 36 }, (_, index) => <i key={index} style={{ left: `${(index * 37 + 11) % 100}%`, top: `${(index * 61 + 7) % 100}%`, opacity: 0.15 + (index % 5) * 0.09, width: index % 6 === 0 ? 2 : 1, height: index % 6 === 0 ? 2 : 1 }} />)}
        </div>
        <header className="ai-process-heading">
          <h2 id="ai-process-heading">{copy.production0Title || filmText.production.production0Title}</h2>
          <p>{copy.production1Text || filmText.production.production1Text}</p>
        </header>
        <ol className="ai-process-stages">
          {STEPS.map((step, index) => <li className="ai-process-step" ref={element => { steps.current[index] = element; }} key={step.title}>
            <span className="ai-process-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{copy["filmStep"+index+"Title"] || step.title}</h3><p>{copy["filmStep"+index+"Text"] || step.text}</p>
          </li>)}
        </ol>
        <nav className="ai-process-navigation" aria-label="Film production stages">
          {STEPS.map((step, index) => <button key={step.title} ref={element => { buttons.current[index] = element; }} type="button" aria-label={`Stage ${index + 1}: ${step.title}`} onClick={() => goToStep(index)}><span>{String(index + 1).padStart(2, "0")}</span><span>{step.short}</span></button>)}
        </nav>
        <div className="ai-process-progress" aria-hidden="true"><span ref={progressBar} /></div>
      </div>
    </section>
  );
}

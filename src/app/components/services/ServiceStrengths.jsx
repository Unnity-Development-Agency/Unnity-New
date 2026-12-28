"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Lightbulb } from "lucide-react";
import { alignPage } from "../SmoothScroll";
import ProcessBackground, { processColor } from "../ProcessBackground";
import "./service-strengths.css";

const phoneQuery = "(max-width: 800px)";
function subscribePhone(update) {
  const query = matchMedia(phoneQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}
const isPhone = () => matchMedia(phoneQuery).matches;
const serverPhone = () => false;

export default function ServiceStrengths({ name, slug, city, content }) {
  const { intro, points, tools } = content;
  const phone = useSyncExternalStore(subscribePhone, isPhone, serverPhone);
  const steps = useRef(null);
  const wordmark = useRef(null);

  function followPointer(event) {
    if (event.pointerType !== "mouse") return;
    const mark = wordmark.current;
    mark.style.translate = `${event.clientX}px ${event.clientY}px`;
    mark.dataset.visible = "";
  }

  useEffect(() => {
    if (phone) return;
    const viewport = steps.current;
    const list = viewport.firstElementChild;
    const section = viewport.closest("section");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const items = [...list.children];
    let count = items.length;
    let stops = [];
    let settle;

    function displayStep(animate) {
      clearTimeout(settle);
      list.toggleAttribute("data-animate", animate);
      if (animate) settle = setTimeout(() => list.removeAttribute("data-animate"), 410);
      list.style.transform = "translate3d(0," + -(stops[index] || 0) + "px,0)";
      items.forEach((item, i) => {
        const phase = i < index ? "past" : i >= index + count ? "preview" : "visible";
        item.toggleAttribute("data-enter", animate && phase === "visible" && item.dataset.phase !== phase);
        item.dataset.phase = phase;
      });
    }
    let index = 0;
    let pin = 0;
    const toggle = section.querySelector(".strength-playback");
    let paused = false;
    let visible = false;
    let timer;
    let nextMove = 0;
    let pending;
    let wheelDistance = 0;

    function schedule() {
      clearTimeout(timer);
      if (!visible || paused || document.hidden || index >= stops.length - 1) return;
      timer = setTimeout(() => {
        if (viewport.matches(":focus-visible") || document.body.style.overflow === "hidden") {
          schedule();
          return;
        }
        move(1);
      }, 2500);
    }

    function move(direction) {
      clearTimeout(pending);
      const wait = nextMove - performance.now();
      if (wait > 0) {
        pending = setTimeout(() => move(direction), wait);
        return;
      }
      const next = index + direction;
      if (next < 0 || next >= stops.length) return;
      index = next;
      displayStep(true);
      nextMove = performance.now() + 320;
      schedule();
    }

    function togglePlayback() {
      paused = !paused;
      toggle.setAttribute("aria-pressed", String(paused));
      toggle.textContent = paused ? "Resume" : "Pause";
      schedule();
    }
    let lastWheel = -Infinity;

    let previousGap = 0;
    let inputUntil = 0;
    let touchY;
    let usedSwipe = false;

    function measure() {
      const padding = parseFloat(getComputedStyle(section).paddingBottom);
      const available = window.innerHeight - 84 - viewport.offsetTop - viewport.parentElement.offsetTop - padding;
      count = Math.min(3, items.length);
      const groupHeight = size => Math.max(...items.slice(size - 1).map((last, i) =>
        last.offsetTop + last.offsetHeight - items[i].offsetTop
      ));
      while (count > 1 && groupHeight(count) > available) count--;
      const preview = items[count]?.offsetTop + 22;
      const height = Math.min(available, Math.max(groupHeight(count), preview || 0));
      viewport.style.height = !motion.matches && count < items.length && height >= groupHeight(count)
        ? height + "px" : "auto";
      if (section.offsetHeight > window.innerHeight - 84) viewport.style.height = "auto";
      if (viewport.style.height === "auto") count = items.length;
      stops = items.slice(0, items.length - count + 1).map(item => item.offsetTop);
      index = Math.min(index, stops.length - 1);
      displayStep(false);
      pin = Math.max(84, Math.round((window.innerHeight - section.offsetHeight) / 2));
      previousGap = section.getBoundingClientRect().top - pin;
      toggle.hidden = stops.length < 2;
      schedule();
    }

    // Catch inertial scrolling that passes the centre between input events.
    function checkArrival() {
      if (stops.length < 2) return;
      const gap = section.getBoundingClientRect().top - pin;
      const down = previousGap > 0 && gap <= 0 && index < stops.length - 1;
      const up = previousGap < 0 && gap >= 0 && index > 0;
      previousGap = gap;
      if ((!down && !up) || performance.now() > inputUntil || Math.abs(gap) > window.innerHeight) return;
      inputUntil = 0;
      wheelDistance = 0;
      usedSwipe = true;
      if (Math.abs(gap) > 0.5) alignPage(window.scrollY + gap);
    }

    function advance(event, delta) {
      if (!delta || stops.length < 2 || !event.cancelable || document.body.style.overflow === "hidden") return;
      const now = performance.now();
      inputUntil = now + 1100;
      const direction = Math.sign(delta);
      const gap = section.getBoundingClientRect().top - pin;
      const locked = Math.abs(gap) <= 8;
      if (!locked && (gap * direction < 0 || Math.abs(gap) > Math.min(360, Math.abs(delta) + 12))) return;
      const next = index + direction;
      if (next < 0 || next >= stops.length) {
        clearTimeout(pending);
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (!locked) {
        alignPage(window.scrollY + gap);
        wheelDistance = 0;
        schedule();
        return;
      }
      if (event.type === "wheel") {
        if (now - lastWheel > 110 || Math.sign(wheelDistance) !== direction) wheelDistance = 0;
        lastWheel = now;
        wheelDistance += delta;
        if (Math.abs(wheelDistance) < 22) return;
        wheelDistance = 0;
      }
      move(direction);
    }

    function wheel(event) {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      advance(event, event.deltaY * (event.deltaMode === 1 ? 16 : 1));
    }

    function start(event) {
      touchY = event.touches[0].clientY;
      usedSwipe = false;
      inputUntil = performance.now() + 1500;
    }

    function swipe(event) {
      if (event.touches.length !== 1) return;
      if (usedSwipe) {
        event.preventDefault();
        return;
      }
      const delta = touchY - event.touches[0].clientY;
      if (Math.abs(delta) < 8) return;
      advance(event, delta);
      usedSwipe = event.defaultPrevented;
    }

    function key(event) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        advance(event, event.key === "ArrowDown" ? 100 : -100);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.8;
      schedule();
    }, { threshold: [0, 0.8] });
    observer.observe(section);
    toggle.addEventListener("click", togglePlayback);
    document.addEventListener("visibilitychange", schedule);
    const resize = new ResizeObserver(measure);
    resize.observe(list);
    resize.observe(section.querySelector(".expertise-overview"));
    motion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", checkArrival, { passive: true });
    window.addEventListener("wheel", wheel, { capture: true, passive: false });
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchmove", swipe, { capture: true, passive: false });
    viewport.addEventListener("keydown", key);
    measure();
    return () => {
      resize.disconnect();
      observer.disconnect();
      clearTimeout(settle);
      clearTimeout(timer);
      clearTimeout(pending);
      toggle.removeEventListener("click", togglePlayback);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", checkArrival);
      window.removeEventListener("wheel", wheel, true);
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchmove", swipe, true);
      viewport.removeEventListener("keydown", key);
    };
  }, [points, phone]);

  return (
    <section
      className="svc-section service-strengths"
      style={{ background: `var(--service-panel, ${processColor})` }}
      data-service={slug}
      aria-labelledby="strength-why"
      onPointerEnter={followPointer}
      onPointerMove={followPointer}
      onPointerLeave={() => wordmark.current?.removeAttribute("data-visible")}
    >
      <ProcessBackground spaced />
      <button className="strength-playback" type="button" aria-label="Pause automatic steps" aria-pressed="false" hidden>Pause</button>
      <span className="expertise-wordmark" ref={wordmark} aria-hidden="true">UNNITY</span>
      <div className="svc-container">
        <div className="expertise-stage">
          <header className="expertise-overview">
            <p className="svc-eyebrow">{content.label || "Unnity Media · " + (city || "Delhi NCR")}</p>
            <h2 id="strength-why">{content.heading || <>Why choose Unnity for <span>{name}?</span></>}</h2>
            {!phone && <p className="expertise-summary">{intro}</p>}
            {tools && <ul className="expertise-tools" aria-label="Development tools">
              {tools.map(tool => <li key={tool}>{tool}</li>)}
            </ul>}
          </header>
          {phone ? <>
            <ol className="strength-list flex flex-col">
              {points.map(({ title, copy }, index) => (
                <li key={title}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="strength-note">
              <strong><Lightbulb size={16} aria-hidden="true" /> {content.note || "Worth knowing"}</strong>
              <p>{intro}</p>
            </aside>
          </> : (
          <div className="expertise-window" ref={steps} tabIndex={0} role="region" aria-label="Reasons to choose Unnity">
            <ol className="expertise-points">
              {points.map(({ title, copy }, index) => (
                <li key={title}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div className="expertise-copy">
                    <h3 aria-label={title}>
                      {title.split(/(\s+)/).map((word, i, words) => {
                        if (!word.trim()) return word;
                        const start = words.slice(0, i).join("").length;
                        return (
                          <span className="strength-word" aria-hidden="true" key={i}>
                            {Array.from(word, (letter, j) => (
                              <span key={j} style={{ "--delay": Math.round(140 * (start + j) / title.length) + "ms" }}>
                                {letter}
                              </span>
                            ))}
                          </span>
                        );
                      })}
                    </h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const AUTO_SPEED = 24; // px per second on small screens (slow drift)

export default function ProcessTimeline({ steps }) {
  const scrollerRef = useRef(null);
  const [p, setP] = useState(0); // 0 → 1 progress

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = scrollerRef.current?.closest("section");
      if (!el) return;
      const sc = scrollerRef.current;
      if (sc && sc.scrollWidth > sc.clientWidth + 1) return; // sideways mode: handled below
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const next = (vh * 0.9 - r.top) / (r.height * 0.75);
      setP(Math.min(1, Math.max(0, next)));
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
  }, []);

  /* Small screens: the row drifts slowly start → end, then end → start, forever.
     Finger scroll still works; auto-drift pauses while touching and resumes after a moment.
     Progress follows the sideways position there. */
  useEffect(() => {
    const sc = scrollerRef.current;
    if (!sc) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let pos = sc.scrollLeft;
    let dir = 1;
    let prev = performance.now();
    let holdUntil = 0;
    let paused = false;
    let visible = true;
    let resumeT = 0;
    let raf = 0;

    const setProgress = () => {
      const max = sc.scrollWidth - sc.clientWidth;
      if (max > 1) setP(Math.min(1, Math.max(0, sc.scrollLeft / max)));
    };
    const pause = () => {
      paused = true;
      clearTimeout(resumeT);
    };
    const resume = (ms = 1800) => {
      clearTimeout(resumeT);
      resumeT = setTimeout(() => {
        pos = sc.scrollLeft;
        paused = false;
      }, ms);
    };
    const release = () => resume();
    const onWheel = () => {
      pause();
      resume();
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(now - prev, 50);
      prev = now;
      const max = sc.scrollWidth - sc.clientWidth;
      if (reduce || !visible || paused || max <= 1 || now < holdUntil) return;
      if (Math.abs(sc.scrollLeft - pos) > 2) pos = sc.scrollLeft; // user moved it
      pos += (dir * AUTO_SPEED * dt) / 1000;
      if (pos >= max) {
        pos = max;
        dir = -1;
        holdUntil = now + 1200;
      } else if (pos <= 0) {
        pos = 0;
        dir = 1;
        holdUntil = now + 1200;
      }
      sc.scrollLeft = pos;
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), {
      threshold: 0.1,
    });
    io.observe(sc);

    sc.addEventListener("scroll", setProgress, { passive: true });
    sc.addEventListener("touchstart", pause, { passive: true });
    sc.addEventListener("pointerdown", pause, { passive: true });
    sc.addEventListener("touchend", release, { passive: true });
    sc.addEventListener("touchcancel", release, { passive: true });
    sc.addEventListener("pointerup", release, { passive: true });
    sc.addEventListener("pointercancel", release, { passive: true });
    sc.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", setProgress);
    setProgress();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeT);
      io.disconnect();
      sc.removeEventListener("scroll", setProgress);
      sc.removeEventListener("touchstart", pause);
      sc.removeEventListener("pointerdown", pause);
      sc.removeEventListener("touchend", release);
      sc.removeEventListener("touchcancel", release);
      sc.removeEventListener("pointerup", release);
      sc.removeEventListener("pointercancel", release);
      sc.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", setProgress);
    };
  }, []);

  const last = steps.length - 1;
  const isActive = (i) => i === 0 || p >= i / last - 0.001;

  return (
    <div
      ref={scrollerRef}
      className="process-timeline -mx-5 mt-10 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div className="relative w-max lg:w-full">
        <ol className="grid grid-flow-col auto-cols-[230px] gap-4 [--col:230px] lg:auto-cols-fr lg:[--col:calc((100%-64px)/5)]">
          {/* Centre line: first marker centre to last marker centre */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 h-px -translate-y-1/2"
            style={{
              left: "calc(var(--col) / 2)",
              right: "calc(var(--col) / 2)",
            }}
          >
            <div className="absolute inset-0 border-t border-dashed border-white/25" />
            <div
              className="absolute -inset-x-0 -top-px h-[3px] origin-left rounded-full bg-white transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `scaleX(${p})` }}
            />
          </div>

          {steps.map((s, i) => {
            const active = isActive(i);
            const above = i % 2 === 0; // alternate: 1,3,5 above the line, 2,4 below
            const Stem = (
              <span
                aria-hidden="true"
                className={[
                  "block h-7 w-px transition-colors duration-300 motion-reduce:transition-none",
                  active ? "bg-white/60" : "bg-white/15",
                ].join(" ")}
              />
            );
            const Text = (
              <div className="process-step-copy max-w-[210px] px-1 text-center">
                <h3
                  className={[
                    "text-[18px] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 motion-reduce:transition-none",
                    active ? "text-white" : "text-white/60",
                  ].join(" ")}
                >
                  {s.title}
                </h3>
                <p
                  className={[
                    "mt-2 text-[14px] leading-relaxed transition-colors duration-300 motion-reduce:transition-none",
                    active ? "text-white/70" : "text-white/40",
                  ].join(" ")}
                >
                  {s.text}
                </p>
              </div>
            );
            return (
              <li
                key={s.title}
                className="grid grid-rows-[1fr_auto_1fr] justify-items-center"
                aria-current={
                  active && (i === last || !isActive(i + 1))
                    ? "step"
                    : undefined
                }
              >
                <div className="flex flex-col items-center self-end">
                  {above && (
                    <>
                      {Text}
                      {Stem}
                    </>
                  )}
                </div>

                <span
                  className={[
                    "relative z-10 flex h-11 w-11 items-center justify-center rounded-full text-[14px] font-semibold transition-all duration-300 motion-reduce:transition-none",
                    active
                      ? "bg-white text-[#2A1650] ring-[6px] ring-white/10"
                      : "border border-white/30 bg-[#2A1650] text-white/60",
                  ].join(" ")}
                >
                  {i + 1}
                </span>

                <div className="flex flex-col items-center self-start">
                  {!above && (
                    <>
                      {Stem}
                      {Text}
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

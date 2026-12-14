"use client";

import { useEffect, useRef } from "react";

export default function FilmBackdrop() {
  const video = useRef(null);
  useEffect(() => {
    const element = video.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !preference.matches && !navigator.connection?.saveData) element.play().catch(() => {});
      else element.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.05 });
    observer.observe(element);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); preference.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, []);
  return <div className="ai-hero-backdrop" aria-hidden="true"><video ref={video} src="/AiVideos/hero-city.mp4" poster="/AiVideos/hero-city.jpg" preload="none" muted loop playsInline tabIndex={-1} /></div>;
}

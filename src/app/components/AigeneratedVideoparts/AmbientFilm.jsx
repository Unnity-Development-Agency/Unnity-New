"use client";
import { useEffect, useRef } from "react";

export default function AmbientFilm({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !preference.matches && !navigator.connection?.saveData) {
        if (!video.getAttribute("src")) video.src = src;
        video.play().catch(() => {});
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.1 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", sync);
    return () => { observer.disconnect(); video.pause(); document.removeEventListener("visibilitychange", sync); preference.removeEventListener("change", sync); };
  }, [src]);
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

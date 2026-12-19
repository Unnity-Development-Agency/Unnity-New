"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let scroll;

export function alignPage(top, smooth = false) {
  if (scroll) scroll.scrollTo(top, smooth ? { duration: 0.32 } : { immediate: true });
  else window.scrollTo({ top, behavior: "instant" });
}

export default function SmoothScroll() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");

    function configure() {
      scroll?.destroy();
      scroll = undefined;
      if (motion.matches) return;
      scroll = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        prevent: () => document.body.style.overflow === "hidden",
      });
    }
    configure();
    motion.addEventListener("change", configure);
    return () => {
      motion.removeEventListener("change", configure);
      scroll?.destroy();
      scroll = undefined;
    };
  }, []);
  return null;
}



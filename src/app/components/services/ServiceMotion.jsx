"use client";
import { useEffect } from "react";

export default function ServiceMotion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set();
    let observer;
    function stop() { observer?.disconnect(); animations.forEach(animation => animation.cancel()); animations.clear(); }
    function start() {
      stop();
      if (preference.matches || !window.IntersectionObserver) return;
      observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (target.contains(document.activeElement)) return;
        const animation = target.animate([{ opacity: 0, transform: "translateY(18px)", filter: "blur(0)" }, { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }], { duration: 600, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }), { threshold: .08 });
      document.querySelectorAll(".svc-section-top, .svc-approach-steps details, .svc-faq details, .svc-reasons li").forEach(element => observer.observe(element));
    }
    start(); preference.addEventListener("change", start);
    return () => { stop(); preference.removeEventListener("change", start); };
  }, []);
  return null;
}

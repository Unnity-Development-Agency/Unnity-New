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
        const hero = target.closest(".svc-hero-copy");
        const index = [...target.parentElement.children].indexOf(target);
        const animation = target.animate([{ opacity: 0, transform: `translateY(${hero ? 24 : 18}px)`, filter: hero ? "blur(5px)" : "blur(0)" }, { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }], { duration: hero ? 850 : 600, delay: hero ? index * 90 : 0, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }), { threshold: .08 });
      document.querySelectorAll(".svc-hero-copy > *, .svc-section-top, .svc-solution-rows article, .svc-approach-steps details, .svc-faq details, .svc-reasons li").forEach(element => observer.observe(element));
    }
    start(); preference.addEventListener("change", start);
    return () => { stop(); preference.removeEventListener("change", start); };
  }, []);
  return null;
}

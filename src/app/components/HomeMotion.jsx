"use client";

import { useEffect } from "react";

const CARDS = ".work-card, .expertise-card, .wk-card, .ai-fit-card, .ai-format-composition, .web-type-card, .web-scope-item, .ai-video-hero-media, [aria-labelledby='clients-say-heading'] article";
const CONTENT = [
  ".hero-copy > *",
  ".about-unnity-intro > *",
  ".about-unnity-content > p",
  ".about-unnity-highlight",
  ".section-heading > *",
  ".service-copy > h3, .service-copy > p, .service-copy > ul, .service-copy > a",
  ".work-showcase-heading h2, .work-showcase-heading p",
  ".work-card-info > *",
  ".home-heading-surface > *",
  ".home-process ol > li",
  "[aria-labelledby='clients-say-heading'] article > div > p",
  ".home-faq-intro > h2, .home-faq-intro > p",
  ".home-faq-tabs button",
  ".home-faq-layout li",
  ".expertise-heading > *",
  ".expertise-card > :not(.expertise-sheen)",
  ".expertise-footer > *",
  ".ai-video-hero-copy > *",
  ".ai-section-heading > *",
  ".wk-card h3",
  ".ai-delivery-notes article",
  ".ai-film-questions details",
  ".web-hero-copy > *",
  ".web-heading > *",
  ".web-preview-wrap",
  ".web-process-track > li",
  ".web-readiness-grid > article",
  ".web-faq-list > details",
].join(", ");

export default function HomeMotion({ rootSelector = ".home-page" }) {
  useEffect(() => {
    const root = document.querySelector(rootSelector);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || !window.IntersectionObserver) return;
    let observer;
    let mutations;
    let frame;
    const animations = new Map();

    function stop() {
      observer?.disconnect();
      mutations?.disconnect();
      cancelAnimationFrame(frame);
      animations.forEach(animation => animation.cancel());
      animations.clear();
    }

    function start() {
      stop();
      if (preference.matches) return;
      const registered = new WeakSet();
      observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          // Re-entering the viewport never replays an entrance.
          if (target.dataset.homeEntered) return;
          target.dataset.homeEntered = "true";
          const index = [...target.parentElement.children].indexOf(target);
          const card = target.matches(CARDS);
          const sign = index % 2 ? 1 : -1;
          const compact = window.innerWidth <= 650;
          const from = card
            ? { opacity: 0, transform: `perspective(1000px) translateY(${compact ? 14 : 24}px) rotateX(6deg) rotateY(${sign * (compact ? 3 : 8)}deg) scale(.985)` }
            : { opacity: 0, translate: `${sign * (compact ? 8 : 16)}px 10px` };
          const to = card
            ? { opacity: 1, transform: "perspective(1000px) translateY(0) rotateX(0) rotateY(0) scale(1)" }
            : { opacity: 1, translate: "0 0" };
          if (target.contains(document.activeElement)) return;
          const animation = target.animate([from, to], {
            duration: card ? 520 : 400,
            delay: Math.min(index % 4, 3) * 30,
            easing: "cubic-bezier(.16, 1, .3, 1)",
            fill: "backwards",
          });
          animations.set(target, animation);
          animation.onfinish = () => animations.delete(target);
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -16px 0px" });

      function register() {
        root.querySelectorAll(`${CARDS}, ${CONTENT}`).forEach(element => {
          if (registered.has(element) || element.dataset.homeEntered) return;
          registered.add(element);
          observer.observe(element);
        });
      }
      register();
      // Category changes and Explore more introduce fresh cards.
      mutations = new MutationObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(register);
      });
      mutations.observe(root, { childList: true, subtree: true });
    }

    function finishFocused(event) {
      animations.forEach((animation, element) => {
        if (element.contains(event.target)) animation.finish();
      });
    }

    start();
    preference.addEventListener("change", start);
    root.addEventListener("focusin", finishFocused);
    return () => {
      stop();
      preference.removeEventListener("change", start);
      root.removeEventListener("focusin", finishFocused);
    };
  }, [rootSelector]);

  return null;
}

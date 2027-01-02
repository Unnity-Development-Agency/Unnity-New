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
  ".home-heading-surface > *",
  ".home-process ol > li",
  ".home-faq-intro > h2, .home-faq-intro > p",
  ".home-faq-tabs button",
  ".home-faq-layout li",
  ".expertise-heading > *",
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

const targets = [
  CARDS, CONTENT, ".service-hover-card", ".directory-card", ".svc-section-top",
  ".svc-faq details", ".svc-process-copy", ".svc-process-story figure",
  ".solution-stage", ".expertise-overview", ".strength-note",
  ".svc-cta-band", ".industry-copy > *", ".industry-marketing :is(h2,p,li)",
  "main :is(h1,h2,h3,p,article,details)", "main footer h3",
].join(", ");

const distance = 180;

export default function SectionMotion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Set();
    const scaled = new Map();
    let frame = 0;

    function reset(element) {
      scaled.get(element)?.cancel();
      scaled.delete(element);
    }

    function apply(element, top) {
      const progress = Math.min(1, Math.max(0, (window.innerHeight - top) / distance));
      if (progress === 1 || element.matches(":focus-within")) {
        reset(element);
        return;
      }
      // Streamed sections can still be hydrating. Keep scroll effects off the style attribute.
      let animation = scaled.get(element);
      if (!animation) {
        animation = element.animate([
          { scale: "0.86", transformOrigin: "center top" },
          { scale: "1", transformOrigin: "center top" },
        ], { duration: 1000, fill: "both" });
        animation.pause();
        scaled.set(element, animation);
      }
      animation.currentTime = 1000 * (1 - (1 - progress) ** 2);
    }

    function update() {
      frame = 0;
      const positions = Array.from(active, element => [element, element.getBoundingClientRect().top]);
      for (const [element, top] of positions) apply(element, top);
    }

    function schedule() {
      if (!frame && active.size) frame = requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!target.isConnected) continue;
        if (isIntersecting) {
          active.add(target);
          apply(target, boundingClientRect.top);
        } else {
          active.delete(target);
          reset(target);
        }
      }
    }, { rootMargin: "0px 0px 160px" });

    function register(node) {
      if (!(node instanceof Element)) return;
      const elements = [...node.querySelectorAll(targets)];
      if (node.matches(targets)) elements.push(node);
      for (const element of elements) {
        if (element.closest("[aria-hidden=true], [hidden], .svc-hero-studio, .projects-page .work-track, dialog, svg")) continue;
        if (element.parentElement?.closest(targets)) continue;
        observer.observe(element);
      }
    }

    const mutations = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.removedNodes) {
          if (!(node instanceof Element) || node.isConnected) continue;
          for (const element of [node, ...node.querySelectorAll(targets)]) {
            observer.unobserve(element);
            active.delete(element);
            reset(element);
          }
        }
        record.addedNodes.forEach(register);
      }
    });

    function stop() {
      observer.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      active.clear();
      scaled.forEach(animation => animation.cancel());
      scaled.clear();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("focusin", schedule);
      document.removeEventListener("focusout", schedule);
    }

    function start() {
      stop();
      if (preference.matches) return;
      register(document.body);
      mutations.observe(document.body, { childList: true, subtree: true });
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      document.addEventListener("focusin", schedule);
      document.addEventListener("focusout", schedule);
    }

    start();
    preference.addEventListener("change", start);
    return () => {
      stop();
      preference.removeEventListener("change", start);
    };
  }, []);

  return null;
}

"use client";

import { useEffect, useRef } from "react";
import "./pointer-accent.css";

const words = ["Discover", "Shape", "Create", "Refine"];
const interactive = "a, button, input, select, textarea, label, summary, nav, [role=button], [role=tab], [contenteditable], [tabindex]:not([tabindex='-1']), video, canvas";

export default function PointerAccent() {
  const haloRef = useRef(null);
  const rippleRef = useRef(null);
  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const halo = haloRef.current;
    const ripple = rippleRef.current;
    let wordIndex = 0;
    let frame = 0;
    let x = 0;
    let y = 0;
    let press = null;
    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      halo.hidden = true;
      ripple.hidden = true;
      press = null;
    }
    function move(event) {
      if (!media.matches || event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(() => {
        halo.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        halo.hidden = false;
        frame = 0;
      });
    }
    function down(event) {
      press = media.matches && event.pointerType === "mouse" && event.button === 0
        ? { x: event.clientX, y: event.clientY } : null;
    }
    function click(event) {
      const start = press;
      press = null;
      if (!start || !media.matches || !event.detail || event.defaultPrevented || window.getSelection()?.toString()) return;
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) return;
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.closest("main") || target.closest(interactive)) return;
      if (!target.matches("main, section, article, aside, header, div, ul, ol, li, figure") || target.isContentEditable) return;
      ripple.textContent = words[wordIndex++ % words.length];
      ripple.style.left = Math.max(48, Math.min(innerWidth - 48, event.clientX)) + "px";
      ripple.style.top = Math.max(44, event.clientY) + "px";
      ripple.hidden = false;
      for (const animation of ripple.getAnimations({ subtree: true })) {
        animation.currentTime = 0;
        animation.play();
      }
    }
    function endRipple(event) {
      if (!event.pseudoElement) ripple.hidden = true;
    }
    const listeners = new AbortController();
    const options = { signal: listeners.signal, passive: true };
    document.addEventListener("pointermove", move, options);
    document.addEventListener("pointerdown", down, options);
    document.addEventListener("click", click, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    window.addEventListener("blur", hide, options);
    media.addEventListener("change", hide, options);
    ripple.addEventListener("animationend", endRipple, options);
    return () => { listeners.abort(); hide(); };
  }, []);
  return <div aria-hidden="true" className="pointer-accent"><i ref={haloRef} className="pointer-halo" hidden /><span ref={rippleRef} className="pointer-word" hidden /></div>;
}

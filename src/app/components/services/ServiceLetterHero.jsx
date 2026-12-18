"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function ServiceLetterHero({ initial, revealText, logos }) {
  const logoKey = JSON.stringify(logos || []);
  const host = useRef(null);
  const controller = useRef(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const abort = new AbortController();
    let disposed = false;
    const hero = host.current.parentElement;
    // ScrollTrigger reparents the hero when pinning, which can restart CSS animations.
    const intro = hero.getAnimations({ subtree: true }).filter(
      animation => ["svc-sweep", "svc-slide-in"].includes(animation.animationName),
    );
    Promise.all([
      import("./service-letter-scene"),
      Promise.allSettled(intro.map(animation => animation.finished)),
    ])
      .then(([{ createLetterScene }]) => {
        if (disposed) return;
        hero.dataset.introDone = "true";
        return createLetterScene(host.current, initial, abort.signal, revealText, JSON.parse(logoKey));
      })
      .then((scene) => {
        if (disposed) scene?.dispose();
        else controller.current = scene;
      })
      .catch((error) => {
        if (!disposed && error.name !== "AbortError" && host.current) {
          host.current.dataset.unavailable = "true";
          host.current.dataset.error = error.message;
          delete host.current.dataset.ready;
        }
      });
    return () => {
      disposed = true;
      abort.abort();
      controller.current?.dispose();
      controller.current = null;
    };
  }, [initial, revealText, logoKey]);
  return (
    <>
      <div className="svc-hero-wipe" aria-hidden="true" key={revealText}>
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} style={{ "--row": index }} />
        ))}
      </div>
      <div className="svc-letter-world" ref={host} aria-hidden="true">
        <span className="svc-letter-fallback">{initial}</span>
      </div>
      <button
        className="svc-motion-toggle"
        aria-label={paused ? "Play hero animation" : "Pause hero animation"}
        aria-pressed={paused}
        onClick={() => {
          const next = !paused;
          setPaused(next);
          controller.current?.pause(next);
        }}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
        <span>{paused ? "Play motion" : "Pause motion"}</span>
      </button>
    </>
  );
}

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
    import("./service-letter-scene")
      .then(({ createLetterScene }) =>
        createLetterScene(host.current, initial, abort.signal, revealText, JSON.parse(logoKey)),
      )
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

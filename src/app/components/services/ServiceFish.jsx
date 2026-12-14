"use client";
import { useEffect, useRef } from "react";

export default function ServiceFish() {
  const host = useRef(null);
  useEffect(() => {
    const abort = new AbortController();
    let scene, disposed = false, started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      import("./service-fish-scene").then(({ createFishScene }) => createFishScene(host.current, abort.signal)).then(value => { if (disposed) value?.dispose(); else scene = value; }).catch(() => {});
    }, { rootMargin: "300px" });
    observer.observe(host.current);
    return () => { disposed = true; abort.abort(); observer.disconnect(); scene?.dispose(); };
  }, []);
  return <div ref={host} className="svc-fish-world" aria-hidden="true" />;
}

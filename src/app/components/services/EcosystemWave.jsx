"use client";

import { useEffect, useRef } from "react";
import { createCity } from "./ecosystemCity";

export default function EcosystemWave() {
  const canvas = useRef(null);

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const section = surface.closest(".svc-ecosystem");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width, height, paths = [], frame, previous = 0, time = 0, visible = false;

    let hub, city;
    let target = 0, drift = 0;
    const move = event => { target = (event.clientX / innerWidth - .5) * 14; };
    const leave = () => { target = 0; };

    // A rotating, perspective-projected halo anchored to the centre of the diagram.
    function halo() {
      const r = hub.w * .82;
      ctx.fillStyle = "#d8c6ff";
      for (let ring = 0; ring < 5; ring++) {
        const angle = time * .12 + ring * Math.PI / 5;
        const sin = Math.sin(angle), cos = Math.cos(angle);
        for (let i = 0; i < 96; i++) {
          const a = i / 96 * Math.PI * 2 + time * .14;
          const z = Math.sin(a) * .68;
          const scale = 1 / (1 - .25 * z);
          const x = Math.cos(a) * r * scale;
          const y = Math.sin(a) * r * .73 * scale;
          ctx.globalAlpha = .32 + z * .3;
          ctx.fillRect(hub.x + x * cos - y * sin, hub.y + x * sin + y * cos, 1.45 * scale, 1.45 * scale);
        }
      }
      ctx.globalAlpha = 1;
    }
    function draw() {
      drift = motion.matches ? 0 : drift + (target - drift) * .075;
      if (city) city.style.transform = `translateX(${drift.toFixed(2)}px)`;
      ctx.clearRect(0, 0, width, height);
      halo();
      ctx.lineWidth = 1;
      paths.forEach((path, index) => {
        ctx.strokeStyle = "#c7adff72";
        ctx.stroke(path);
        if (motion.matches) return;
        ctx.setLineDash([10, 170]);
        ctx.lineDashOffset = -time * 50 - index * 64;
        ctx.strokeStyle = "#ceb0ffba";
        ctx.stroke(path);
        ctx.setLineDash([]);
      });
    }
    function tick(now) {
      if (now - previous >= 32) {
        time += Math.min(now - previous, 64) / 1000;
        previous = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!width || !visible || document.hidden) return;
      draw();
      if (!motion.matches) frame = requestAnimationFrame(tick);
    }
    function measure() {
      const box = surface.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const ratio = Math.min(devicePixelRatio, 1.5);
      if (city?.width !== Math.ceil((width + 24) * ratio) || city?.height !== Math.ceil(height * ratio)) {
        city?.remove();
        city = createCity(width + 24, height, ratio);
        city.className = "svc-city";
        city.setAttribute("aria-hidden", "true");
        surface.before(city);
      }
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      function point(el) {
        const rect = el.getBoundingClientRect();
        return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2, w: rect.width };
      }
      hub = point(section.querySelector(".svc-hub"));
      const stacked = innerWidth <= 900;
      const dense = stacked || section.querySelector(".svc-network").dataset.dense === "true";
      paths = [];
      const rail = Math.max(8, section.querySelector(".svc-network").getBoundingClientRect().left - box.left + 4);
      for (const group of section.querySelectorAll(".svc-tech-group")) {
        const logo = group.querySelector(".svc-parent-logo");
        const parent = point(logo || group.querySelector("h3"));
        const sign = stacked || parent.x > hub.x ? 1 : -1;
        const gap = logo ? parent.w / 2 : parent.w / 2 + 5;
        const x = parent.x - sign * gap;
        const wire = new Path2D();
        if (stacked) {
          const y = hub.y + hub.w * .64;
          wire.moveTo(hub.x, hub.y);
          wire.quadraticCurveTo(hub.x, y, hub.x - 18, y);
          wire.arcTo(rail, y, rail, parent.y, 10);
          wire.arcTo(rail, parent.y, x, parent.y, 10);
          wire.lineTo(x, parent.y);
        } else {
          const mid = (hub.x + sign * hub.w * .48 + x) / 2;
          wire.moveTo(hub.x, hub.y);
          wire.bezierCurveTo(mid, hub.y, mid, parent.y, x, parent.y);
        }
        paths.push(wire);
        const nodes = [...group.querySelectorAll(".svc-tech-node")].map(point);
        nodes.forEach(node => {
          const path = new Path2D();
          const start = parent.x + gap * sign;
          path.moveTo(start, parent.y);
          if (dense && nodes.length > 1) {
            const y = node.y - node.w / 2 - (stacked ? 10 : 15);
            const bend = start + sign * (stacked ? 9 : 16);
            path.bezierCurveTo(bend, parent.y, bend, y, bend + sign * 10, y);
            path.arcTo(node.x, y, node.x, node.y, 7);
            path.lineTo(node.x, node.y);
          } else {
            const mid = (start + node.x) / 2;
            path.bezierCurveTo(mid, parent.y, mid, node.y, node.x, node.y);
          }
          paths.push(path);
        });
      }
      sync();
    }
    const resize = new ResizeObserver(measure);
    resize.observe(surface);
    resize.observe(section.querySelector(".svc-network"));
    section.querySelectorAll(".svc-tech-group").forEach(group => resize.observe(group));
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(surface);
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", leave);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      city?.remove();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
      resize.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={canvas} className="svc-ecosystem-wave" aria-hidden="true" />;
}

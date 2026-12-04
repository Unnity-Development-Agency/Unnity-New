"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./ParticleHero.css";

const WORDS = ["UNNITY", "CREATE", "GROWTH"];

export default function ParticleHero() {
  const field = useRef(null);
  const root = useRef(null);
  const cursor = useRef(null);
  const mode = useRef("form");
  const [behaviour, setBehaviour] = useState("form");

  useEffect(() => {
    const canvas = field.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const host = root.current;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const buffer = document.createElement("canvas");
    const ink = buffer.getContext("2d", { willReadFrequently: true });
    let width = 0, height = 0, particles = [], targets = [];
    let frame = 0, last = 0, elapsed = 0, index = 0, switched = false;
    let visible = true, reduced = media.matches, disposed = false;
    let time = 0, driftMix = 0, burstHoldUntil = 0;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    const cursorPoint = { x: 0, y: 0, tx: 0, ty: 0, active: false };

    function buildTargets() {
      buffer.width = Math.round(width);
      buffer.height = Math.round(height);
      const size = Math.min(width * .21, height * .85, 300);
      ink.font = `800 ${size}px Arial, sans-serif`;
      const measured = ink.measureText(WORDS[index]).width;
      ink.font = `800 ${size * Math.min(1, width * .78 / measured)}px Arial, sans-serif`;
      ink.textAlign = "center";
      ink.textBaseline = "middle";
      ink.fillStyle = "white";
      ink.fillText(WORDS[index], width / 2, height / 2 + size * .045);
      const pixels = ink.getImageData(0, 0, buffer.width, buffer.height).data;
      const points = [];
      const step = width < 600 ? 2 : 3;
      for (let y = 0; y < buffer.height; y += step) {
        for (let x = 0; x < buffer.width; x += step) {
          if (pixels[(y * buffer.width + x) * 4 + 3] > 100) points.push({ x: x + Math.random() * 2, y: y + Math.random() * 2 });
        }
      }
      // Stable spatial correspondence avoids chaotic full-width crossings.
      points.sort((a, b) => a.x - b.x || a.y - b.y);
      targets = points;
      const count = Math.min(points.length, width < 600 ? 1800 : 6500);
      particles.length = Math.min(particles.length, count);
      while (particles.length < count) {
        const brand = Math.random() < .16;
        particles.push({
          x: Math.random() * width, y: Math.random() * height,
          vx: 0, vy: 0, seed: Math.random() * Math.PI * 2,
          cloudX: .035 + Math.random() * .93,
          cloudY: .06 + Math.random() * .88,
          size: brand ? .7 + Math.random() * .35 : .55 + Math.random() * .4,
          brand,
        });
      }
      canvas.dataset.word = WORDS[index];
    }

    function paint(dt = 1) {
      ctx.clearRect(0, 0, width, height);
      const follow = 1 - Math.exp(-dt * .28);
      if (pointer.active) { pointer.x += (pointer.tx - pointer.x) * follow; pointer.y += (pointer.ty - pointer.y) * follow; }
      if (cursorPoint.active && cursor.current) {
        cursorPoint.x += (cursorPoint.tx - cursorPoint.x) * follow;
        cursorPoint.y += (cursorPoint.ty - cursorPoint.y) * follow;
        cursor.current.style.transform = `translate3d(${cursorPoint.x}px, ${cursorPoint.y}px, 0)`;
      }
      const smooth = value => { const v = Math.max(0, Math.min(1, value)); return v * v * v * (v * (v * 6 - 15) + 10); };
      const scatter = reduced ? 0 : elapsed < 3350 ? smooth((elapsed - 3000) / 350) : 1 - smooth((elapsed - 3350) / 500);
      const driftTarget = mode.current === "drift" && !reduced ? 1 : 0;
      driftMix = reduced ? 0 : driftMix + (driftTarget - driftMix) * (1 - Math.exp(-dt * .055));
      const spaceMix = scatter + (1 - scatter) * driftMix;
      canvas.dataset.mode = mode.current;
      canvas.dataset.phase = reduced ? "formed" : scatter > .95 ? "scattered" : scatter > .01 ? (elapsed < 3350 ? "dissolving" : "assembling") : "formed";
      particles.forEach((p, i) => {
        const target = targets[Math.floor(i * targets.length / particles.length)];
        if (!target) return;
        const curl = Math.sin(spaceMix * Math.PI);
        const formX = target.x + Math.cos(p.seed + time * .001) * (1.1 + 12 * curl);
        const formY = target.y + Math.sin(p.seed + time * .0008) * (1.1 + 12 * curl);
        const driftX = width * (.07 + p.cloudX * .86 + Math.sin(p.cloudY * 6.28 + time * .00022) * .035);
        const driftY = height * (.5 + (p.cloudY - .5) * .6 + Math.sin(p.cloudX * 6.28 + time * .0003) * .16 + Math.cos(p.cloudX * 11 - time * .00018 + p.cloudY * 2) * .055);
        p.depth = p.cloudY;
        const tx = formX + (driftX - formX) * spaceMix;
        const ty = formY + (driftY - formY) * spaceMix;
        if (reduced) { p.x = tx; p.y = ty; }
        else {
          // Broad ribbons preserve spacing without collecting at the edges.
          const spring = .035 - driftMix * .018;
          let desiredX = tx, desiredY = ty;
          const dx = tx - pointer.x, dy = ty - pointer.y;
          const dist = Math.hypot(dx, dy);
          const radius = Math.min(width * .28, 115);
          if (pointer.active && dist < radius) {
            const angle = dist > .1 ? Math.atan2(dy, dx) : p.seed;
            const displacement = (radius - dist) * 1.05;
            desiredX += Math.cos(angle) * displacement;
            desiredY += Math.sin(angle) * displacement;
          }
          const ax = (desiredX - p.x) * spring, ay = (desiredY - p.y) * spring;
          const damping = Math.pow(.84 + driftMix * .025, dt);
          p.vx = (p.vx + ax * dt) * damping;
          p.vy = (p.vy + ay * dt) * damping;
          p.x += p.vx * dt; p.y += p.vy * dt;
        }
      });
      // Batch dots by colour and depth to keep motion light.
      for (const brand of [false, true]) {
        for (let layer = 0; layer < 3; layer++) {
        ctx.globalAlpha = (brand ? 1 : .8 + layer * .1) * (1 - driftMix * (.12 - layer * .04));
        // Bright particles keep the word readable on the neutral zinc surface.
        ctx.fillStyle = brand ? "#170C37" : "#f7f7f5";
        ctx.beginPath();
        particles.forEach(p => {
          if (p.brand !== brand || Math.min(2, Math.floor(p.depth * 3)) !== layer) return;
          const size = p.size * (1 + driftMix * ((layer - 1) * .24));
          ctx.moveTo(p.x + size, p.y);
          ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        });
        ctx.fill();
        }
      }
      if (!reduced) {
        for (const brand of [false, true]) {
          ctx.globalAlpha = .18 + driftMix * .12;
          ctx.strokeStyle = brand ? "#170C37" : "#f7f7f5";
          ctx.lineWidth = .65; ctx.beginPath();
          particles.forEach(p => {
            if (p.brand !== brand) return;
            ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - Math.max(-5, Math.min(5, p.vx)) * 1.2, p.y - Math.max(-5, Math.min(5, p.vy)) * 1.2);
          });
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick(now) {
      frame = 0;
      if (disposed || !visible || document.hidden || reduced) return;
      const ms = last ? Math.min(now - last, 40) : 16.67;
      last = now; time += ms;
      if (time >= burstHoldUntil) elapsed += ms;
      if (mode.current === "drift") { elapsed = 0; switched = false; }
      if (elapsed >= 3350 && !switched) {
        index = (index + 1) % WORDS.length;
        switched = true;
        buildTargets();
      }
      if (elapsed >= 5000) { elapsed %= 5000; switched = false; }
      paint(ms / 16.67);
      frame = requestAnimationFrame(tick);
    }
    function resume() {
      cancelAnimationFrame(frame); last = 0;
      if (!disposed && visible && !document.hidden && !reduced) frame = requestAnimationFrame(tick);
    }
    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      if (!width || !height) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTargets();
      paint(); canvas.dataset.ready = "true"; resume();
    }
    function move(e) {
      if (e.pointerType !== "mouse" || reduced) return;
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left; pointer.ty = e.clientY - rect.top;
      if (!pointer.active) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
      pointer.active = true;
      const bounds = host.getBoundingClientRect();
      cursorPoint.tx = e.clientX - bounds.left; cursorPoint.ty = e.clientY - bounds.top;
      if (!cursorPoint.active) { cursorPoint.x = cursorPoint.tx; cursorPoint.y = cursorPoint.ty; }
      cursorPoint.active = true;
      if (cursor.current) cursor.current.style.opacity = "1";
    }
    function leave() {
      pointer.active = cursorPoint.active = false;
      if (cursor.current) cursor.current.style.opacity = "0";
    }
    function burst(e) {
      if (reduced || e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      burstHoldUntil = time + 900;
      particles.forEach(p => {
        const dx = p.x - x, dy = p.y - y, distance = Math.hypot(dx, dy);
        if (distance > 155) return;
        const strength = (1 - distance / 155) * 6;
        const angle = distance > .1 ? Math.atan2(dy, dx) : p.seed;
        p.vx = Math.max(-7, Math.min(7, p.vx + Math.cos(angle) * strength));
        p.vy = Math.max(-7, Math.min(7, p.vy + Math.sin(angle) * strength));
      });
    }
    function preference() { reduced = media.matches; paint(); resume(); }
    const observer = new ResizeObserver(resize); observer.observe(canvas); observer.observe(host);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
    intersection.observe(host);
    media.addEventListener("change", preference);
    document.addEventListener("visibilitychange", resume);
    host.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", burst);
    host.addEventListener("pointerleave", leave);
    return () => {
      disposed = true; cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect();
      media.removeEventListener("change", preference); document.removeEventListener("visibilitychange", resume);
      host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerdown", burst);
    };
  }, []);

  return (
    <section ref={root} className="particle-hero" aria-labelledby="particle-hero-heading">
      <div className="ph-atmosphere" aria-hidden="true"><div className="ph-glow" /></div>
      <span className="ph-cursor" ref={cursor} aria-hidden="true" />
      <div className="ph-topline"><span><i /> INDEPENDENT MINDS. SHARED AMBITION.</span><span>STRATEGY / CREATIVE / GROWTH</span></div>
      <div className="ph-stage">
        <div className="ph-fallback" aria-hidden="true">UNNITY</div>
        <canvas ref={field} aria-hidden="true" className="ph-canvas" />
      </div>
      <div className="ph-bottom">
      <div className="ph-copy">
        <h1 id="particle-hero-heading" className="ph-enter">Make your brand<br />the <em>next big thing.</em></h1>
        <p className="ph-description ph-enter">Sharp strategy. Standout creative. Paid media that works. We bring it all together to help ambitious brands grow.</p>
        <div className="ph-actions ph-enter">
          <a className="ph-primary" href="https://calendly.com/sayam-unnity/30min">Let&apos;s talk growth <ArrowUpRight size={18} /></a>
          <a className="ph-secondary" href="/case-studies">Explore our work <ArrowDown size={16} /></a>
        </div>
      </div>
      <div className="ph-behaviour ph-enter">
        <p>Move to push &middot; Click to scatter</p>
        <span id="ph-behaviour-label">BEHAVIOUR</span>
        <div role="group" aria-labelledby="ph-behaviour-label">
          {["form", "drift"].map(value => <button key={value} type="button" aria-pressed={behaviour === value} onClick={() => { mode.current = value; setBehaviour(value); }}>{value}</button>)}
        </div>
      </div>
      </div>
    </section>
  );
}


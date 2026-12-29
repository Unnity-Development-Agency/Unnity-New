"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import texture from "../../../../public/images/industry-earth.webp";
import { projectCity, rad } from "./globe.mjs";
import { animateSurface } from "./earth-light";
import { makeSphere } from "./make-sphere";

// Endpoints relative to the pin, in percent of the globe diameter.
const directions = [
  [29, -15], [-24, 19], [12, 35], [-27, -13], [33, 14], [-11, 36], [23, 26], [-32, 3], [34, -3], [-22, 29],
];

export default function InteractiveEarth({ logos, view, camera, city, point }) {
  const globe = useRef(null);
  const origin = point && projectCity(camera, point);
  useEffect(() => {
    const root = globe.current;
    const canvas = root.querySelector(".svc-earth-rotation");
    const stopSurface = animateSurface(root);
    const marker = root.querySelector(".svc-beacon");
    const image = new window.Image();
    const [pitch, center, roll] = camera;
    let draw, drag, frame, timer;
    let longitude = center, tilt = roll;

    function paint() {
      if (!draw) return;
      const width = image.naturalWidth;
      const offset = Math.round(((longitude % 360 + 360) % 360) * width / 360) % width;
      draw(offset);
      canvas.style.transform = "rotate(" + tilt + "deg)";
      canvas.style.opacity = 1;
      if (!marker) return;
      const [lat, lon] = point;
      const depth = Math.sin(lat*rad)*Math.sin(pitch*rad) +
        Math.cos(lat*rad)*Math.cos(pitch*rad)*Math.cos((lon-longitude)*rad);
      Object.assign(marker.style, projectCity([pitch, longitude, tilt], point));
      marker.style.opacity = Math.max(0, Math.min(1, depth * 8));
    }
    function prepare() {
      if (!image.src) image.src = texture.src;
    }
    image.onload = () => {
      draw = makeSphere(canvas, image, pitch * rad);
      if (drag || root.dataset.moving) paint();
    };
    function start(event) {
      if (!event.isPrimary || event.button !== 0) return;
      prepare();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      root.setPointerCapture(event.pointerId);
      drag = { x: event.clientX, y: event.clientY, longitude, tilt };
    }
    function move(event) {
      if (!drag || !event.isPrimary) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      root.dataset.moving = "true";
      longitude = drag.longitude - dx * 160 / root.clientWidth;
      tilt = drag.tilt + dy * 65 / root.clientWidth;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    }
    function end() {
      drag = null;
      if (!root.dataset.moving) return;
      timer = setTimeout(() => {
        const startTime = performance.now();
        const delta = ((longitude - center) % 360 + 540) % 360 - 180;
        const angle = tilt - roll;
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        function restore(now) {
          const t = reduced ? 0 : Math.max(0, 1 - (now - startTime) / 900) ** 3;
          longitude = center + delta * t;
          tilt = roll + angle * t;
          paint();
          if (t) frame = requestAnimationFrame(restore);
          else {
            canvas.style.opacity = 0;
            delete root.dataset.moving;
          }
        }
        frame = requestAnimationFrame(restore);
      }, 1800);
    }
    root.addEventListener("pointerenter", prepare);
    root.addEventListener("pointerdown", start);
    root.addEventListener("pointermove", move);
    root.addEventListener("lostpointercapture", end);
    return () => {
      stopSurface();
      image.onload = null;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      root.removeEventListener("pointerenter", prepare);
      root.removeEventListener("pointerdown", start);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("lostpointercapture", end);
    };
  }, [camera, point]);

  return (
    <div className="svc-earth" ref={globe} aria-hidden="true">
      <Image src={view} alt="" fill unoptimized loading="eager" />
      <canvas className="svc-earth-rotation" />
      <canvas className="svc-earth-light" />
      {origin && <>
        <span className="svc-beacon" style={origin}>
          <svg width="30" height="39" viewBox="0 0 30 39">
            <path fill="#e63228" stroke="#ffbbb4" strokeWidth=".8"
              d="M15 38.5C13 32 1 23 1 14.5a14 14 0 0 1 28 0C29 23 17 32 15 38.5Z" />
            <circle cx="15" cy="14.5" r="5.5" fill="white" />
          </svg>
          <span>{city}</span>
        </span>
        {logos.map((src, index) => {
          const [x, y] = directions[index];
          return (
            <span key={src + index} className="svc-signal" style={{
              ...origin, "--x": x + "cqw", "--y": y + "cqw",
              animationDelay: -(index * 1.4 + 2.2) + "s", animationDuration: logos.length * 1.4 + "s",
            }}>
              <Image src={src} loading="eager" unoptimized width={24} height={24} alt="" />
            </span>
          );
        })}
      </>}
    </div>
  );
}

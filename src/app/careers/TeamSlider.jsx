"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import welcome from "./welcome.webp";
import collaborate from "./collaborate.webp";
import celebrate from "./celebrate.webp";

// Photos by fauxels on Pexels, in order: 3184291, 3184360, 3184422.
const interval = 3200;
const slides = [
  { photo: welcome, alt: "Colleagues shaking hands across a meeting table", position: "92% 38%" },
  { photo: collaborate, alt: "Teammates reviewing a project together", position: "44% 18%" },
  { photo: celebrate, alt: "A team celebrating with a high five", position: "100% 36%" },
];

// Match each image's cover crop so the first and last frames line up with the stills.
function crop(image, width, height) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const [x, y] = image.style.objectPosition.split(" ").map(parseFloat);
  return {
    image, scale,
    x: (image.naturalWidth * scale - width) * x / 100,
    y: (image.naturalHeight * scale - height) * y / 100 - image.offsetTop,
  };
}

function mosaic(canvas, from, to, finish) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    finish();
    return;
  }
  const w = from.clientWidth, h = from.clientHeight;
  const density = Math.min(window.devicePixelRatio, 2);
  canvas.width = Math.round(w * density);
  canvas.height = Math.round(h * density);
  const photos = [crop(from, w, h), crop(to, w, h)];
  const cols = Math.min(52, Math.max(20, Math.round(w / 28)));
  const rows = Math.round(h * cols / w);
  const duration = 300;
  let end = 0;
  const tiles = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = Math.round(col * canvas.width / cols);
      const y = Math.round(row * canvas.height / rows);
      const width = Math.round((col + 1) * canvas.width / cols) - x;
      const height = Math.round((row + 1) * canvas.height / rows) - y;
      // A narrow diagonal wave with a small, repeatable stagger between neighbours.
      const delay = 420 * col / cols + 88 * row / rows + (col * 31 + row * 17) % 47;
      end = Math.max(end, delay + duration);
      tiles.push({ x, y, width, height, delay });
    }
  }
  let frame;
  let previous = -1;
  const start = performance.now();
  function draw(now) {
    const elapsed = now - start;
    for (const { x, y, width, height, delay } of tiles) {
      // Keep untouched and already reassembled tiles on the canvas.
      if (previous >= 0 && (elapsed < delay || previous >= delay + duration)) continue;
      const progress = Math.min(1, Math.max(0, (elapsed - delay) / duration));
      const photo = photos[progress < .5 ? 0 : 1];
      const unit = density * photo.scale;
      const distance = Math.abs(2 * progress - 1);
      const size = 1 - (1 - distance) ** 3;
      const dx = width * (1 - size) / 2, dy = height * (1 - size) / 2;
      ctx.clearRect(x, y, width, height);
      ctx.drawImage(photo.image, (x + photo.x * density) / unit, (y + photo.y * density) / unit,
        width / unit, height / unit, x + dx, y + dy, width * size, height * size);
    }
    previous = elapsed;
    if (elapsed < end) frame = requestAnimationFrame(draw);
    else finish();
  }
  draw(start);
  canvas.hidden = false;
  return () => {
    cancelAnimationFrame(frame);
    canvas.hidden = true;
  };
}

export default function TeamSlider() {
  const banner = useRef(null);
  const canvas = useRef(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(banner.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!ready || !visible || reducedMotion) return;
    let stop;
    const timer = setTimeout(() => {
      const next = (active + 1) % slides.length;
      const images = banner.current.querySelectorAll(".career-slide");
      stop = mosaic(canvas.current, images[active], images[next], () => setActive(next));
    }, interval);
    return () => {
      clearTimeout(timer);
      stop?.();
    };
  }, [active, ready, visible, reducedMotion]);

  return (
    <div ref={banner} className="career-photo">
      {slides.map(({ photo, alt, position }, index) => (
        <Image key={photo.src} src={photo} alt={alt} fill unoptimized loading="eager"
          className="career-slide" aria-hidden="true" data-active={active === index}
          style={{ objectPosition: position }}
          onLoad={event => setReady([...event.currentTarget.parentElement.querySelectorAll(".career-slide")]
            .every(image => image.complete && image.naturalWidth > 0))} />
      ))}
      <canvas ref={canvas} className="career-mosaic" hidden aria-hidden="true" />
    </div>
  );
}

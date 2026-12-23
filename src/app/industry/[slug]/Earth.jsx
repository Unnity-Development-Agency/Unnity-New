"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

// Geographic coordinates are illustrative anchors, not a live customer feed.
const points = [
  [28.61, 77.21, "Delhi"],
  [51.51, -0.13, "London", "Apparel"],
  [25.2, 55.27, "Dubai", "FMCG"],
  [1.29, 103.86, "Singapore", "Dental"],
  [-33.87, 151.21, "Sydney", "Hotels"],
  [32.78, -96.8, "Dallas", "IT"],
  [47.61, -122.33, "Seattle", "Telecom"],
  [25.76, -80.19, "Miami", "Beauty"],
  [-31.95, 115.86, "Perth", "Fitness"],
  [55.95, -3.19, "Edinburgh"],
  [33.45, -112.07, "Phoenix"],
  [-12.46, 130.84, "Darwin"],
  [26.85, 80.95, "Lucknow"],
  [42.36, -71.06, "Boston"],
];

const rad = Math.PI / 180;
const sin = Math.sin(19 * rad);
const cos = Math.cos(19 * rad);

// Precompute the orthographic projection once. Rotation then only changes
// the source column per pixel, with no repeated trig or per-frame allocations.
function makeSphere(canvas, image) {
  const size = Math.min(960, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.5)));
  const w = image.naturalWidth, h = image.naturalHeight;
  const source = document.createElement("canvas");
  source.width = w;
  source.height = h;
  const texture = source.getContext("2d", { willReadFrequently: true });
  texture.drawImage(image, 0, 0);
  const pixels = new Uint32Array(texture.getImageData(0, 0, w, h).data.buffer);
  source.width = 0;
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const frame = ctx.createImageData(size, size);
  const output = new Uint32Array(frame.data.buffer);
  const lookup = new Int32Array(output.length).fill(-1);
  for (let row = 0; row < size; row++) {
    const y = 1 - (row + 0.5) * 2 / size;
    for (let col = 0; col < size; col++) {
      const x = (col + 0.5) * 2 / size - 1;
      const z2 = 1 - x*x - y*y;
      if (z2 < 0) continue;
      const z = Math.sqrt(z2);
      const u = 0.5 + Math.atan2(x, cos*z - sin*y) / (2*Math.PI);
      const v = 0.5 - Math.asin(cos*y + sin*z) / Math.PI;
      lookup[row*size + col] = Math.floor(v*h)*w + Math.floor(u*w);
    }
  }
  return (offset) => {
    for (let i = 0; i < lookup.length; i++) {
      const index = lookup[i];
      if (index >= 0) output[i] = pixels[index + offset - (index % w + offset >= w ? w : 0)];
    }
    ctx.putImageData(frame, 0, 0);
  };
}

function placePins(pins, longitude, size, tilt) {
  const placed = [];
  const visible = [];
  points.forEach(([lat, lon], index) => {
    const pin = pins[index];
    const angle = lon*rad - longitude;
    const depth = Math.cos(lat*rad) * Math.cos(angle);
    const height = Math.sin(lat*rad);
    const z = depth*cos + height*sin;
    const east = Math.cos(lat*rad)*Math.sin(angle);
    const north = height*cos - depth*sin;
    const x = east*Math.cos(tilt) + north*Math.sin(tilt);
    const y = north*Math.cos(tilt) - east*Math.sin(tilt);
    const px = x*size/2, py = -y*size/2;
    const crowded = visible.some(([a,b]) => (px-a)**2 + (py-b)**2 < 26**2)
      || placed.some(([l,t]) => px > l-9 && px < l+105 && py < t-4 && py > t-43);
    if (z <= 0.04 || crowded) {
      pin.style.opacity = 0;
      return;
    }
    visible.push([px, py]);
    pin.style.opacity = Math.min(1, (z - 0.04)*7);
    pin.style.transform = `translate3d(${x*size/2}px,${-y*size/2}px,0)`;
    const label = pin.firstElementChild;
    if (!label) return;
    const halfWidth = Math.max(40, Math.sqrt(Math.max(0, (size/2)**2 - (py-23)**2)) - 12);
    const left = Math.max(-halfWidth, Math.min(px-50, halfWidth-100));
    const top = -y*size/2;
    const overlap = Math.abs(left + 50 - px) > 38 || placed.some(([l, t]) => Math.abs(l-left) < 106 && Math.abs(t-top) < 48)
      || visible.some(([a,b]) => a > left-9 && a < left+105 && b < top-4 && b > top-43);
    label.style.opacity = overlap || halfWidth < 53 || z < .28 ? 0 : 1;
    label.style.left = (left - x*size/2) + "px";
    if (!overlap && halfWidth >= 53 && z >= .28) placed.push([left, top]);
  });
}

const shortNames = {
  "Dentist & Dental Equipment": "Dental",
  "B2B – Shipping Automation Solution": "Shipping",
  "B2B – Apparel Sourcing Platform": "Sourcing",
  "Entertainment & Celebrations": "Events",
  "Room Freshness / Diffusers": "Diffusers",
  "Book Publishing House": "Publishing",
  "Music Distribution Platform": "Music",
  "Wedding / Matrimonial": "Weddings",
  "Men's Belts & Wallets": "Accessories",
};

function Globe({ industry, preview, onOpen, positionRef, paused }) {
  const globe = useRef(null);
  const gesture = useRef(null);
  const redraw = useRef(null);
  const follow = useRef(0);

  useEffect(() => {
    if (paused) return;
    const root = globe.current;
    const canvas = root.querySelector("canvas");
    const pins = root.querySelectorAll(".earth-pin");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const image = new Image();
    const view = positionRef.current;
    let visible = false, id, draw, previous, lastOffset, lastTilt;
    let size = root.clientWidth;
    function paint(time) {
      if (!draw || !visible || document.hidden) return;
      const dt = previous ? Math.min(time - previous, 80) : 0;
      previous = time;
      if (!gesture.current?.held && !motion.matches) {
        view.angle += dt * (follow.current || 0.000048);
      }
      const w = image.naturalWidth;
      const offset = Math.floor(((view.angle / (2*Math.PI)) % 1 + 1) % 1 * w);
      if (offset !== lastOffset || view.tilt !== lastTilt) {
        if (offset !== lastOffset) draw(offset);
        canvas.style.transform = "rotate(" + view.tilt + "rad)";
        placePins(pins, offset*2*Math.PI/w, size, view.tilt);
        lastOffset = offset;
        lastTilt = view.tilt;
      }
      if (!motion.matches) id = requestAnimationFrame(paint);
    }
    function restart() {
      cancelAnimationFrame(id);
      previous = lastOffset = undefined;
      paint(performance.now());
    }
    redraw.current = () => { if (motion.matches) restart(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    const resize = new ResizeObserver(() => {
      size = root.clientWidth;
      restart();
    });
    observer.observe(root);
    resize.observe(root);
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", restart);
    image.onload = () => {
      draw = makeSphere(canvas, image);
      restart();
    };
    // Blue Marble texture from three-globe/example/img/earth-blue-marble.jpg.
    image.src = "/images/industry-earth.webp";
    return () => {
      image.onload = null;
      cancelAnimationFrame(id);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", restart);
      motion.removeEventListener("change", restart);
    };
  }, [paused, positionRef]);

  function begin(event) {
    if (!event.isPrimary || event.button !== 0) return;
    const { angle, tilt } = positionRef.current;
    gesture.current = { x: event.clientX, y: event.clientY, angle, tilt, held: true };
    event.currentTarget.setPointerCapture(event.pointerId);
    follow.current = 0;
  }
  function move(event) {
    if (!event.isPrimary) return;
    const start = gesture.current;
    const box = event.currentTarget.getBoundingClientRect();
    if (!start?.held) {
      if (preview && event.pointerType === "mouse") {
        const distance = (event.clientX - box.left) / box.width - 0.5;
        follow.current = Math.abs(distance) < .08 ? 0 : -distance * .002;
      }
      return;
    }
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 5) return;
    start.moved = true;
    positionRef.current.angle = start.angle - dx * 3 / box.width;
    positionRef.current.tilt = Math.max(-.65, Math.min(.65, start.tilt + dy * 1.5 / box.height));
    redraw.current?.();
  }
  function key(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    positionRef.current.angle += event.key === "ArrowLeft" ? .22 : -.22;
    redraw.current?.();
  }

  const selected = shortNames[industry] || industry;
  const Tag = preview ? "div" : "button";
  return (
    <Tag className="industry-earth" ref={globe}
      type={preview ? undefined : "button"} tabIndex={0}
      aria-label={preview ? "Rotate Earth with the arrow keys" : "Enlarge interactive Earth"}
      aria-haspopup={preview ? undefined : "dialog"}
      onPointerDown={begin} onPointerMove={move} onKeyDown={key}
      onLostPointerCapture={() => { if (gesture.current) gesture.current.held = false; }}
      onPointerLeave={() => { follow.current = 0; }}
      onClick={event => { if (!event.detail || !gesture.current?.moved) onOpen?.(); }}>
      <span className="earth-surface" aria-hidden="true"><canvas /></span>
      {points.map(([, , city, label], i) => (
        <span className="earth-pin" key={city} aria-hidden="true">
          {(i === 0 || label) && <span>{i === 0 ? selected : label === selected ? "Jewellery" : label}</span>}
        </span>
      ))}
    </Tag>
  );
}

// Lines in each current converge near the globe and fan out as they travel away.
const currents = [
  [9, 4.8, i => `M900 48 C760 ${25+i*4} 711 ${135+i*2} 592 ${77+i*6} S382 ${-5+i*8} 205 112`],
  [4, 3.9, i => `M900 100 C744 86 685 ${168+i*4} 593 ${125+i*5} C${542-i*8} ${101+i*4} ${627+i*3} ${62-i*5} ${630+i*5} 108 C${632+i*6} 166 489 ${98+i*9} 310 178`],
  [8, 4.2, i => `M900 178 C741 ${134+i*6} 683 ${239+i*3} 572 ${192+i*5} S371 ${130+i*9} 192 211`],
  [10, 5.3, i => `M900 317 C747 ${325+i*3} 716 ${217+i*3} 584 ${263+i*7} S371 ${388-i*2} 162 281`],
];

function Breeze() {
  return (
    <svg className="earth-breeze" viewBox="0 0 900 400" preserveAspectRatio="none" aria-hidden="true">
      {currents.map(([count, speed, curve], band) => (
        <g key={band}>
          {Array.from({ length: count }, (_, i) => (
            <path key={i} d={curve(i)} pathLength="1000" style={{
              animationDuration: (speed + (i % 4) * .16) + "s",
              animationDelay: -(band * 1.3 + i * .37) + "s",
            }} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function Earth({ industry }) {
  const dialog = useRef(null);
  const positionRef = useRef({ angle: 72 * rad, tilt: 0 });
  const [open, setOpen] = useState(false);
  return (
    <div className="earth-stage">
      <Breeze />
      <div className="earth-breeze-mirror"><Breeze /></div>
      <Globe industry={industry} positionRef={positionRef} paused={open} onOpen={() => {
        dialog.current.showModal();
        setOpen(true);
      }} />
      <dialog className="earth-preview" aria-label="Explore industries" ref={dialog} data-lenis-prevent
        onClose={() => setOpen(false)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <button type="button" aria-label="Close Earth preview" className="earth-close"
          onClick={() => dialog.current.close()}><X size={24} /></button>
        {open && <Globe industry={industry} positionRef={positionRef} preview />}
        <p>Drag to rotate</p>
      </dialog>
    </div>
  );
}

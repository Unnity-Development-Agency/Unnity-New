"use client";

import { useMemo } from "react";

export const processColor = "#2A1650";

/* ---------- Flower line art: concentric scalloped rings ---------- */
function Flower({ petals = 8, rot = 0, rings = 8, step = 20, className = "" }) {
  const { paths, R } = useMemo(() => {
    const out = [];
    const maxDepth = 0.1 + rings * 0.012;
    const R = rings * step * (1 + maxDepth) + 4;
    for (let i = 1; i <= rings; i++) {
      const base = i * step;
      const depth = 0.1 + i * 0.012; // petals get deeper outward
      const N = 180;
      let d = "";
      for (let k = 0; k <= N; k++) {
        const a = (k / N) * Math.PI * 2;
        const r = base * (1 + depth * Math.cos(petals * a + rot));
        d += `${k === 0 ? "M" : "L"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)} `;
      }
      out.push(d + "Z");
    }
    return { paths: out, R };
  }, [petals, rot, rings, step]);

  return (
    <svg
      aria-hidden="true"
      viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`}
      className={`pointer-events-none absolute ${className}`}
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="#B9A2FF"
          strokeOpacity="0.16"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/* Pinned to the section's own corners so they show on every screen size */
export default function ProcessBackground({ spaced = false }) {
  if (spaced) {
    return (
      <>
        <Flower petals={8} rot={0.3} className="strength-flower-full" />
        <Flower petals={7} rot={1.1} className="strength-flower-half" />
      </>
    );
  }
  return (
    <>
      <Flower
        petals={8}
        rot={0.3}
        className="-left-20 -top-20 w-[240px] sm:-left-28 sm:-top-28 sm:w-[340px] lg:w-[400px]"
      />
      <Flower
        petals={7}
        rot={1.1}
        className="-right-24 top-[28%] w-[220px] sm:-right-28 sm:-top-24 sm:w-[340px] lg:w-[400px]"
      />
      <Flower
        petals={6}
        rot={0.8}
        className="-bottom-20 -left-24 w-[240px] sm:-bottom-28 sm:-left-28 sm:w-[340px] lg:w-[400px]"
      />
      <Flower
        petals={8}
        rot={0.1}
        className="-bottom-24 -right-20 w-[240px] sm:-bottom-28 sm:-right-28 sm:w-[340px] lg:w-[400px]"
      />
    </>
  );
}

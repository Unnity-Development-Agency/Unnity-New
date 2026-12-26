"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useMarket } from "../../components/header/LocationPicker";
import { preferredPath } from "../../components/services/preferences";

export default function Actions({ primary, secondary }) {
  const current = useMarket(usePathname());
  return (
    <div className="industry-actions">
      <button type="button" aria-haspopup="dialog" aria-controls="quote-dialog"
        onClick={() => document.querySelector(".quote-launcher")?.click()}>
        {primary} <ArrowUpRight size={18} />
      </button>
      <Link href={preferredPath(current)}>{secondary} <ArrowRight size={16} /></Link>
    </div>
  );
}

export function Counters({ stats }) {
  const list = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = list.current.querySelectorAll("dd");
    let frame;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 2300));
      const progress = t * t * (3 - 2 * t);
      nodes.forEach((node, i) => {
        const [target, , suffix = ""] = stats[i];
        const value = Math.round(target * progress) + suffix;
        if (node.textContent !== value) node.textContent = value;
      });
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    tick(start);
    return () => cancelAnimationFrame(frame);
  }, [stats]);
  return (
    <dl ref={list}>{stats.map(([count, name, suffix = ""]) => (
      <div key={name}><dt>{name}</dt><dd aria-label={count + suffix}>{count + suffix}</dd></div>
    ))}</dl>
  );
}

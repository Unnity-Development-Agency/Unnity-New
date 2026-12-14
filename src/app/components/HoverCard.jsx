"use client";

import { followCardPointer } from "./cardPointer";
import "./card-effects.css";

export default function HoverCard({ children, className = "", tone = "lilac" }) {
  return <article className={`service-hover-card ${className}`} data-tone={tone} onPointerMove={followCardPointer}>
    <span className="expertise-sheen" aria-hidden="true" />
    {children}
  </article>;
}

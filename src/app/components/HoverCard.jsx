"use client";

import { logoTheme } from "./cardTheme";
import Link from "next/link";
import { followCardPointer } from "./cardPointer";
import "./card-effects.css";

const tones = ["lilac", "sage", "rose", "blue", "peach", "lavender", "mint", "apricot", "periwinkle"];

export default function HoverCard({ children, className = "", index = 0, tone = tones[index % tones.length], as = "article", href, ariaLabel, service, brand }) {
  const Card = href ? Link : as;
  return <Card style={logoTheme({ service, brand })} aria-label={ariaLabel} href={href} className={`service-hover-card ${className}`} data-tone={tone} onPointerMove={followCardPointer}>
    <span className="expertise-sheen" aria-hidden="true" />
    {children}
  </Card>;
}

import Link from "../RouteLink";
import { cityPath } from "./cities";
import { serviceMentions } from "./service-mentions.mjs";
import "./service-text.css";

export function serviceText(text, service = {}) {
  if (typeof text !== "string") return text;
  const parts = [];
  let cursor = 0;
  for (const { index, label, slug } of serviceMentions(text, service)) {
    parts.push(text.slice(cursor, index),
      <Link className="service-mention" key={index}
        href={cityPath(service.city, slug, service.country)}><strong>{label}</strong></Link>);
    cursor = index + label.length;
  }
  return cursor ? [...parts, text.slice(cursor)] : text;
}

import Link from "next/link";
import { cityPath } from "./cities";
import { briefText } from "./briefs.mjs";
export { localIntro } from "./briefs.mjs";
import "./local-brief.css";


export default function LocalBrief({ city = "Delhi", service }) {
  const b = { ...briefText(city, service), ...service.copy };
  return <section className="local-brief">
    <div>
      <p>{b.briefLabel || city + (b.measure ? " / Example brief" : " / Project planning")}</p>
      <h2>{b.briefTitle}</h2>
      <Link href={cityPath(city, "", service.country) + (b.measure ? "#directory" : "")}>{b.briefLink || (b.measure ? "Explore all services in " + city + " →" : "Explore services in " + city)}</Link>
    </div>
    <div>
      <h3>{b.focusTitle}</h3><p>{b.focus}</p>
      {b.outcome && !service.copy?.focus && <p><strong>Business outcome</strong> · {b.outcome}</p>}
      {b.action && <><h3>{service.name} approach</h3><p>{b.action}</p></>}
      {b.measure && <p><strong>{b.measureLabel || "What to measure"}</strong> · {b.measure}</p>}
      <h3>{b.quoteTitle}</h3><p>{b.quote}</p>
    </div>
  </section>;
}

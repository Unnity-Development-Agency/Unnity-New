import Image from "next/image";
import { names, stacks } from "./technology-stacks.json";
import "./technology-stack.css";

const extensions = { flipkart: "png", blinkit: "png", meesho: "png", myntra: "jpg" };

function Ribbon({ logos }) {
  // Repeat complete cycles to fill wide screens, then duplicate for the seamless loop.
  const cycles = Math.ceil(12 / logos.length);
  return (
    <div className="stack-window">
      <div className="stack-track" style={{ "--duration": cycles * logos.length * 5 + "s" }}>
        {Array.from({ length: cycles * 2 }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {logos.map(id => (
              <li key={id}>
                <Image src={`/images/technologies/${id}.${extensions[id] || "svg"}`}
                  alt="" width={36} height={36} unoptimized />
                {names[id]}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function TechnologyStack({ slug, copy = {} }) {
  const logos = stacks[slug];
  return (
    <section className="svc-section tech-stack" aria-labelledby="stack-title">
      <header className={slug === "ai-generated-videos" ? "ai-section-heading" : "svc-section-top"}>
        <h2 id="stack-title">{copy.techTitle || "Technology Stack Showcase"}</h2>
        <p>{copy.techIntro || "A curated ecosystem of mobile, web, backend, cloud, design, and AI tools we use to build scalable digital products"}</p>
      </header>
      <div className="svc-container stack-ribbons">
        <Ribbon logos={logos.filter((_, i) => i % 2 === 0)} />
        <Ribbon logos={logos.filter((_, i) => i % 2 === 1)} />
      </div>
    </section>
  );
}

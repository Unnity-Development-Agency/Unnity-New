"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Words({ text }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>{index ? " " : ""}<span>{word}</span></Fragment>
  ));
}

export default function MarketingSection({ content }) {
  const section = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = section.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const copy = root.firstElementChild;
      let animation;
      function measureLines() {
        animation?.revert();
        const lines = [];
        for (const block of copy.querySelectorAll("h2, p, li")) {
          const color = getComputedStyle(block).color;
          let line;
          for (const word of block.querySelectorAll("span")) {
            const top = word.offsetTop;
            if (!line || top !== line.top) {
              line = { top, color, words: [] };
              lines.push(line);
            }
            line.words.push(word);
          }
        }

        // One timeline keeps the next line muted until the previous line finishes.
        animation = gsap.context(() => {
          gsap.set(copy.querySelectorAll("span"), { color: "#9994a4" });
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: copy,
              start: "top 94%",
              end: "clamp(bottom 80%)",
              scrub: 0.45,
            },
          });
          for (const { words, color } of lines) {
            timeline.to(words, { color, ease: "none", duration: 0.65, stagger: { amount: 0.35 } });
          }
          timeline.scrollTrigger.refresh();
        }, copy);
      }
      const observer = new ResizeObserver(measureLines);
      observer.observe(copy);
      document.fonts.addEventListener("loadingdone", measureLines);
      return () => {
        observer.disconnect();
        document.fonts.removeEventListener("loadingdone", measureLines);
        animation?.revert();
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section className="industry-marketing" ref={section} aria-labelledby="industry-question">
      <div>
        <h2 id="industry-question"><Words text={content.question} /></h2>
        <p><Words text={content.answer} /></p>
        <div className="industry-tips">
          <div className="industry-tips-window">
            <div className="industry-tips-track" data-paused={paused}
              style={{ "--tips-duration": Math.max(16, content.steps.join("").length / 6) + "s" }}>
              <ul>
                {content.steps.map(step => <li key={step}><Words text={step} /></li>)}
              </ul>
              <ul aria-hidden="true">
                {content.steps.map(step => <li key={step}>{step}</li>)}
              </ul>
            </div>
          </div>
          <button type="button" aria-label={paused ? "Resume tips" : "Pause tips"}
            onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
    </section>
  );
}

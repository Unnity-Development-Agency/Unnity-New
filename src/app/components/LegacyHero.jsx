import HeroVisual from "./HeroVisual";
import HeroServiceScroller from "./HeroServiceScroller";
import { ArrowUpRight } from "lucide-react";

// Original hero preserved for reuse. Styles remain in globals.css.
export default function LegacyHero() {
  return (
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow">
              Unnity Media · Digital Marketing · Development House
            </p>
            <h1 id="hero-heading">
              Building Digital Brands.
              <br />
              That Drive Growth.
            </h1>
            <p className="hero-description">
              At Unnity, we build brands through creative design, digital
              solutions, and strategic marketing that drive growth.
            </p>
            <a
              href="https://calendly.com/sayam-unnity/30min"
              className="primary-cta"
              type="button"
            >
              Work With Us <ArrowUpRight size={22} />
            </a>
            <button className="primary-cta" type="button">
              View Portfolio <ArrowUpRight size={22} />
            </button>
            <ul className="hero-services" aria-label="Our expertise">
              <li>Brand strategy</li>
              <li>Paid media</li>
              <li>Content & creative</li>
            </ul>
          </div>
          <HeroVisual />
          <HeroServiceScroller />
        </section>
  );
}

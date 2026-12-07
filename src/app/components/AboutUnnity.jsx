import { ArrowUpRight } from "lucide-react";
import "./AboutUnnity.css";

const highlights = [
  { value: "8", label: "Years of experience" },
  { value: "120", label: "Brands served" },
  { value: "5", label: "Years of client retention" },
];

export default function AboutUnnity() {
  return (
    <section
      className="about-unnity"
      id="about-unnity"
      aria-labelledby="about-unnity-heading"
    >
      <div className="about-unnity-inner">
        <div className="about-unnity-intro">
          <p className="about-unnity-eyebrow">ABOUT UNNITY</p>
          <h2 id="about-unnity-heading">
            Digital marketing.
            <br />
            <span>Built for growth.</span>
          </h2>
          <p className="about-unnity-tagline">
            An independent agency with a shared stake in your next chapter.
          </p>
          <a
            className="about-unnity-cta"
            href="https://calendly.com/sayam-unnity/30min"
          >
            Meet your growth team <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="about-unnity-content">
          <p className="about-unnity-lead">
            Good work starts with understanding your business.
          </p>
          <p>
            We’re Unnity Media. We bring strategy, creative and performance
            marketing together to help brands reach the right people and turn
            interest into action.
          </p>
          <p>
            From Meta and Google Ads to SEO and web development, we work as part
            of your team—with clear communication, thoughtful execution and a
            focus on measurable growth.
          </p>
          <dl className="about-unnity-highlights">
            {highlights.map(({ value, label }) => (
              <div className="about-unnity-highlight" key={label}>
                <dt>{label}</dt>
                <dd>
                  {value}
                  <span>+</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

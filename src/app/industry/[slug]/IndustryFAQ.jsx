import { serviceText } from "../../components/services/ServiceText";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { publicPath } from "@/lib/routes";
import "./industry-faq.css";

export default function IndustryFAQ({ heading, items }) {
  return (
    <section className="industry-faq" aria-labelledby="industry-faq-title">
      <h2 id="industry-faq-title">{heading}</h2>
      <div className="industry-faq-list">
        {items.map(({ q, a }, index) => (
          <details key={q} name="industry-questions" open={index === 0}>
            <summary>
              <span>{q}</span>
              <ChevronDown aria-hidden="true" size={20} />
            </summary>
            <p>{serviceText(a)}</p>
          </details>
        ))}
      </div>
      <div className="industry-faq-contact">
        Have a different question?
        <a href={publicPath("/contact")}>Talk to our team <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import "./ad-study.css";

export default function AdStudy({ study }) {
  const meta = study.publisher === "Meta";
  return (
    <div className="ad-study">
      <div className="ad-study-bar">
        <Image src={meta ? "/images/technologies/meta.svg" : "/images/technologies/googleads.svg"} alt="" width={26} height={26} unoptimized />
        {meta ? "Meta Ads" : "Google Ads"} <span>Published case study</span>
      </div>
      <div className="ad-study-company"><strong>{study.brand}</strong><span>{study.market}</span></div>
      <div className="ad-study-result">
        <small>{study.topic}</small>
        <strong>{study.metric}</strong>
        <div>{study.label}</div>
      </div>
      <div className="ad-study-path">
        {study.steps.map((step, index) => (
          <span key={step}>{index > 0 && <ArrowRight aria-hidden="true" />}{step}</span>
        ))}
      </div>
      <div className="ad-study-note">{study.insight}</div>
    </div>
  );
}

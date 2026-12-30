import Image from "next/image";
import { ArrowRight } from "lucide-react";
import "./ad-study.css";

export function CampaignChecklist({ meta = false, audit = false }) {
  const steps = audit ? [
    ["Wasted spend", "Search terms, locations and bids"],
    ["Conversion accuracy", "Duplicate events and missing orders"],
    ["Landing page review", "Offer, forms and mobile checkout"],
  ] : meta ? [
    ["Product catalogue", "Match product IDs and variant links"],
    ["Facebook & Instagram", "Check the item shown in each ad"],
    ["Purchase tracking", "Verify order value and event IDs"],
  ] : [
    ["Shopify product feed", "Check titles, prices and inventory"],
    ["Google Merchant Center", "Review eligibility and product issues"],
    ["Google Shopping", "Compare orders and margin by item"],
  ];
  return (
    <div className="campaign-checklist">
      <div className="ad-study-bar">
        {!audit && <>
          <Image src="/images/technologies/shopify.svg" alt="" width={26} height={26} unoptimized />
          Shopify <ArrowRight />
        </>}
        <Image src={meta ? "/images/technologies/meta.svg" : "/images/technologies/googleads.svg"} alt="" width={26} height={26} unoptimized />
        {meta ? "Meta Ads" : "Google Ads"}
        <span>{audit ? "Account audit" : "Campaign checklist"}</span>
      </div>
      {steps.map(([title, detail], i) => (
        <div className="campaign-check" key={title}>
          <span>0{i + 1}</span>
          <div><strong>{title}</strong>{detail}</div>
        </div>
      ))}
    </div>
  );
}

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

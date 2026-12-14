import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "meta-ads",
  "name": "Meta Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Meta Ads Services in Delhi NCR",
  "description": "Facebook and Instagram advertising that brings audience insight, creative testing and lead quality into one considered campaign plan. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Creative that connects.",
  "accent": "Campaigns that convert.",
  "intro": "Facebook and Instagram advertising that brings audience insight, creative testing and lead quality into one considered campaign plan.",
  "cta": "Plan your campaign",
  "signals": [
    "Campaign strategy",
    "Audience targeting",
    "Creative campaigns"
  ],
  "overviewHeading": "Give the right audience a reason to act.",
  "overview": "People rarely arrive on social media looking for an advertisement. We develop relevant creative and a clear offer, then test how the message and destination work together.",
  "fit": "For brands building demand, generating enquiries or supporting ecommerce sales through paid social.",
  "scopeIntro": "We define the deliverables around your offer, audience, existing assets, account access and sales follow-up process. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Campaign strategy",
      "Choose objectives and budget allocation around your offer, buying cycle and measurement readiness."
    ],
    [
      "Audience targeting",
      "Develop prospecting and remarketing approaches using available platform controls and permitted first-party data."
    ],
    [
      "Creative campaigns",
      "Plan concepts, hooks and format variations for feed, stories and short-form placements."
    ],
    [
      "Lead generation and optimisation",
      "Review the enquiry journey, lead quality and creative fatigue to guide the next round of testing."
    ]
  ],
  "tools": [
    {
      "name": "Meta",
      "logo": "meta",
      "role": "Social advertising"
    },
    {
      "name": "Instagram",
      "logo": "instagram",
      "role": "Social content"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    },
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    }
  ],
  "solutionsHeading": "Give the campaign a clear role.",
  "solutions": [
    [
      "Lead funnels",
      "Connect a clear offer to a form or landing page and a practical sales follow-up process."
    ],
    [
      "Ecommerce acquisition",
      "Align creative, product pages and catalogue information around purchase decisions."
    ],
    [
      "Creative testing programmes",
      "Build a repeatable process for comparing messages and learning which ideas deserve further investment."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review the offer, audience and existing account."
    ],
    [
      "Shape",
      "Plan campaign structure and creative hypotheses."
    ],
    [
      "Create",
      "Launch with agreed budgets and tracking checks."
    ],
    [
      "Review & deliver",
      "Refine creative and audiences using qualified outcomes."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your offer, audience, existing assets, account access and sales follow-up process, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The meta ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Do you create the ad creatives as well?",
      "Creative planning and production can be included in the scope. We agree the number of concepts, formats, review rounds and the assets your team needs to provide."
    ],
    [
      "Can you guarantee a cost per lead or return on ad spend?",
      "No fixed result can be promised. Offer strength, competition, tracking, creative and follow-up all influence performance. We agree useful measures and review them together."
    ],
    [
      "What do you need to estimate the project?",
      "Share your offer, audience, existing assets, account access and sales follow-up process. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate meta ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "ugc-video",
    "social-performance-combo",
    "website-development"
  ],
  "heroVisual": {
    "initial": "M",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-performance.webp",
    "primaryAlt": "Campaign analysis on a laptop with a chart",
    "secondary": "/images/services/process-strategy.webp",
    "secondaryAlt": "Business team reviewing graphics around a meeting table"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

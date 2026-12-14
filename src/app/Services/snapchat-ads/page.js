import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "snapchat-ads",
  "name": "Snapchat Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Snapchat Ads Services in Delhi NCR",
  "description": "Snapchat campaign strategy and vertical creative that communicate a clear idea quickly and connect attention to a relevant next step. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Made for the moment.",
  "accent": "Designed for the screen.",
  "intro": "Snapchat campaign strategy and vertical creative that communicate a clear idea quickly and connect attention to a relevant next step.",
  "cta": "Plan your campaign",
  "signals": [
    "Audience and objective planning",
    "Vertical creative direction",
    "Campaign setup"
  ],
  "overviewHeading": "Build for how people actually watch.",
  "overview": "A small vertical screen rewards focused storytelling. We plan the opening, product message and action together, then review the creative in the context of the campaign objective.",
  "fit": "For consumer brands with a relevant audience and an offer that can be expressed clearly through short-form creative.",
  "scopeIntro": "We define the deliverables around your target audience, vertical assets, product benefit and destination page. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Audience and objective planning",
      "Assess whether Snapchat fits your audience, product and campaign goals before choosing the activation scope."
    ],
    [
      "Vertical creative direction",
      "Develop hooks, pacing and product demonstrations that work within the agreed mobile formats."
    ],
    [
      "Campaign setup",
      "Organise eligible placements, budget controls and destination checks around the selected objective."
    ],
    [
      "Creative iteration",
      "Use campaign observations to refine the message and opening rather than changing every variable at once."
    ]
  ],
  "tools": [
    {
      "name": "Snapchat",
      "logo": "snapchat",
      "role": "Vertical social creative"
    },
    {
      "name": "DaVinci Resolve",
      "logo": "davinciresolve",
      "role": "Editing and colour"
    },
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    }
  ],
  "solutionsHeading": "Give the campaign a clear role.",
  "solutions": [
    [
      "Product introductions",
      "Explain a product benefit through a focused mobile-first creative idea."
    ],
    [
      "Offer-led campaigns",
      "Connect a timely offer to a landing page that continues the same message."
    ],
    [
      "Short-form testing",
      "Compare considered variations in opening, demonstration and call to action."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Check audience fit and campaign objectives."
    ],
    [
      "Shape",
      "Develop vertical creative concepts and destination copy."
    ],
    [
      "Create",
      "Launch the agreed campaign and verify measurement."
    ],
    [
      "Review & deliver",
      "Review creative learnings and refine the next version."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your target audience, vertical assets, product benefit and destination page, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The snapchat ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can existing video be adapted for Snapchat?",
      "Often, but cropping alone may not work. We review pacing, framing, captions and the opening message, then identify whether a re-edit or new footage is needed."
    ],
    [
      "Is Snapchat right for a B2B service?",
      "That depends on the audience and objective. We assess fit before recommending spend and may suggest a different channel when professional context is more important."
    ],
    [
      "What do you need to estimate the project?",
      "Share your target audience, vertical assets, product benefit and destination page. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate snapchat ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "ugc-video",
    "video-production",
    "meta-ads"
  ],
  "heroVisual": {
    "initial": "S",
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

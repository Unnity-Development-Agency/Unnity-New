import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "snapchat-ads",
  "name": "Snapchat Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Snapchat Ads Services in Delhi NCR",
  "description": "Snapchat campaign strategy and vertical creative that communicate a clear idea quickly and connect attention to a relevant next step.",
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
      "Assess whether Snapchat fits your audience, product and campaign goals before choosing the activation scope.",
      "googlesheets"
    ],
    [
      "Vertical creative direction",
      "Develop hooks, pacing and product demonstrations that work within the agreed mobile formats.",
      "premierepro"
    ],
    [
      "Campaign setup",
      "Organise eligible placements, budget controls and destination checks around the selected objective.",
      "snapchat"
    ],
    [
      "Creative iteration",
      "Use campaign observations to refine the message and opening rather than changing every variable at once.",
      "davinciresolve"
    ],
    [
      "Opening frame design",
      "Prepare alternative first frames with a visible product, readable captions and an immediate reason to keep watching.",
      "photoshop"
    ],
    [
      "Mobile destination checks",
      "Test the journey from a vertical ad to the mobile landing page, including load time and form completion.",
      "chrome"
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
      "What should a mobile viewer do after seeing your Snap ad? We check whether your audience uses Snapchat and what action a viewer should take after watching."
    ],
    [
      "Shape",
      "Can someone understand the offer in the opening seconds? We storyboard vertical ads around the opening seconds and plan the destination experience."
    ],
    [
      "Create",
      "Does the destination work on a phone and record the intended action? We launch approved creative and check campaign tracking on mobile."
    ],
    [
      "Review & deliver",
      "Which opening or call to action is worth testing again? We compare creative performance and use viewing and response patterns to brief the next edit."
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
      "What should the first seconds of a vertical ad show?",
      "Show the product or customer problem immediately and make the message understandable with the sound off. Preview the ad on a phone to check that interface controls leave key text readable."
    ],
    [
      "How do we decide whether to film a second Snap ad?",
      "Compare where viewers drop off with what happens after the click. An early drop suggests testing the opening, while visits without enquiries call for a closer look at the offer or destination."
    ],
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
      "Yes. Unnity Media is based in New Delhi and can coordinate snapchat ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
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

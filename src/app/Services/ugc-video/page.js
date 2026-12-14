import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "ugc-video",
  "name": "UGC Video",
  "category": "Social",
  "parent": null,
  "seoTitle": "UGC Video Services in Delhi NCR",
  "description": "Creator-style product videos with considered scripts, real demonstrations and edits designed for the channels where your audience watches. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Product stories",
  "accent": "that feel human.",
  "intro": "Creator-style product videos with considered scripts, real demonstrations and edits designed for the channels where your audience watches.",
  "cta": "Plan your content",
  "signals": [
    "Concepts and hooks",
    "Creator and production briefs",
    "Editing and adaptations"
  ],
  "overviewHeading": "Show the product in a believable context.",
  "overview": "People need to understand what a product does and how it fits their life. We build creator-style video around useful demonstrations and clear messages, without presenting scripted claims as independent customer testimony.",
  "fit": "For brands needing product explainers, short-form ad variations and relatable demonstrations.",
  "scopeIntro": "We define the deliverables around your product, approved claims, creative references and intended ad usage. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Concepts and hooks",
      "Develop opening ideas around the customer problem, product benefit and intended placement."
    ],
    [
      "Creator and production briefs",
      "Set the filming requirements, demonstrations, spoken points and visual references."
    ],
    [
      "Editing and adaptations",
      "Shape pacing, captions, sound and aspect ratios for the agreed distribution channels."
    ],
    [
      "Usage and variation planning",
      "Agree rights and create meaningful variations in message or structure for testing."
    ]
  ],
  "tools": [
    {
      "name": "DaVinci Resolve",
      "logo": "davinciresolve",
      "role": "Editing and colour"
    },
    {
      "name": "Instagram",
      "logo": "instagram",
      "role": "Social content"
    },
    {
      "name": "Meta",
      "logo": "meta",
      "role": "Social advertising"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "Product demonstrations",
      "Show how a product is used and make the key benefit visible."
    ],
    [
      "Paid social assets",
      "Build a family of short-form creative variations around one useful product truth."
    ],
    [
      "Explainer sequences",
      "Turn a complex feature into a clear problem, demonstration and next step."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review product information, audience and usage rights."
    ],
    [
      "Shape",
      "Approve concepts and creator production briefs."
    ],
    [
      "Create",
      "Film or coordinate footage and create first edits."
    ],
    [
      "Review & deliver",
      "Review claims, captions and delivery formats."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your product, approved claims, creative references and intended ad usage, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The ugc video brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Is UGC always filmed by customers?",
      "In this service, UGC refers to creator-style branded content. It may be commissioned from creators and should not be represented as unsolicited customer testimony when it is not."
    ],
    [
      "Can we test several hooks from one shoot?",
      "Yes, where planned in the brief. We define the required opening lines, demonstrations and edit variations before filming so the footage supports useful alternatives."
    ],
    [
      "What do you need to estimate the project?",
      "Share your product, approved claims, creative references and intended ad usage. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate ugc video projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "meta-ads",
    "influencer-marketing",
    "video-production"
  ],
  "heroVisual": {
    "initial": "U",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-production.webp",
    "primaryAlt": "Video editor working in a production studio",
    "secondary": "/images/services/process-design.webp",
    "secondaryAlt": "Designer working on a digital tablet"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "ugc-video",
  "name": "UGC Video",
  "category": "Social",
  "parent": null,
  "seoTitle": "UGC Video Services in Delhi NCR",
  "description": "Creator-style product videos with considered scripts, real demonstrations and edits designed for the channels where your audience watches.",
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
      "Develop opening ideas around the customer problem, product benefit and intended placement.",
      "instagram"
    ],
    [
      "Creator and production briefs",
      "Set the filming requirements, demonstrations, spoken points and visual references.",
      "notion"
    ],
    [
      "Editing and adaptations",
      "Shape pacing, captions, sound and aspect ratios for the agreed distribution channels.",
      "davinciresolve"
    ],
    [
      "Usage and variation planning",
      "Agree rights and create meaningful variations in message or structure for testing.",
      "meta"
    ],
    [
      "Product demonstrations",
      "Plan close-ups and practical usage shots that show how the product works and answer common purchase questions.",
      "youtube"
    ],
    [
      "Captioned mobile edits",
      "Add readable subtitles, keep important text clear of app controls and check each edit with the sound off.",
      "premierepro"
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
      "Where will you use the creator video and for how long? We review product details, creator fit and the usage rights your UGC campaign needs."
    ],
    [
      "Shape",
      "Which product benefit should the creator demonstrate on camera? We agree hooks and talking points while leaving room for the creator’s own voice."
    ],
    [
      "Create",
      "Does the opening show a real use case in the creator's own voice? We coordinate filming and assemble short-form edits from the approved footage."
    ],
    [
      "Review & deliver",
      "Which edits, captions and usage permissions are covered by the brief? We check product claims, captions and export formats before delivering each version."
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
      "Does a UGC quote include raw footage and alternate hooks?",
      "Only when the brief includes them. List each finished edit, opening variation, captioned version and raw clip pack so you can compare creator quotes on the same basis."
    ],
    [
      "What happens if we want a different script after filming?",
      "Agree on the script and product claims before recording. A caption change can usually be handled in the edit, while a different demonstration may require new footage and a revised estimate."
    ],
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
      "Yes. Unnity Media is based in New Delhi and can coordinate ugc video projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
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

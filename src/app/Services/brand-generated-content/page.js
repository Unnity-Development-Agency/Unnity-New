import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "brand-generated-content",
  "name": "BGC (Brand Generated Content)",
  "category": "Social",
  "parent": null,
  "seoTitle": "BGC (Brand Generated Content) Services in Delhi NCR",
  "description": "Brand-owned content that brings your products, expertise and people into a coherent visual and editorial system. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Your brand’s point of view.",
  "accent": "Made visible.",
  "intro": "Brand-owned content that brings your products, expertise and people into a coherent visual and editorial system.",
  "cta": "Plan your content",
  "signals": [
    "Content direction",
    "Production planning",
    "Asset creation"
  ],
  "overviewHeading": "Build a library with a recognisable voice.",
  "overview": "Brand-generated content gives you control over the story and its expression. We plan useful assets around your themes and production opportunities so the library serves more than one post.",
  "fit": "For businesses building an owned content library across social, website and campaign channels.",
  "scopeIntro": "We define the deliverables around your brand themes, existing assets, production access and channel requirements. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Content direction",
      "Define the brand themes, voice and visual standards that connect the assets."
    ],
    [
      "Production planning",
      "Group product, people and process stories into a practical production schedule."
    ],
    [
      "Asset creation",
      "Create agreed photography-led, video or designed content with clear review milestones."
    ],
    [
      "Library and adaptations",
      "Organise delivery formats and variations so the team can find and reuse approved assets."
    ]
  ],
  "tools": [
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    },
    {
      "name": "DaVinci Resolve",
      "logo": "davinciresolve",
      "role": "Editing and colour"
    },
    {
      "name": "Instagram",
      "logo": "instagram",
      "role": "Social content"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "Product libraries",
      "A consistent set of assets that explain features and support product discovery."
    ],
    [
      "Behind-the-scenes stories",
      "Show the processes and people behind the business with appropriate context."
    ],
    [
      "Campaign content systems",
      "Plan owned assets that can support organic publishing and separately scoped paid campaigns."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Audit current assets and brand themes."
    ],
    [
      "Shape",
      "Build the production plan and shot requirements."
    ],
    [
      "Create",
      "Create content and review against the direction."
    ],
    [
      "Review & deliver",
      "Deliver organised files and agreed adaptations."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your brand themes, existing assets, production access and channel requirements, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The bgc (brand generated content) brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "How is BGC different from UGC?",
      "BGC is produced from the brand’s own perspective and under its creative direction. UGC-style work uses a creator-led presentation. Both can be useful, but they serve different storytelling needs."
    ],
    [
      "Can one shoot supply several channels?",
      "Yes, if the required framing, formats and messages are planned in advance. The scope specifies the final deliverables and adaptation requirements."
    ],
    [
      "What do you need to estimate the project?",
      "Share your brand themes, existing assets, production access and channel requirements. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate bgc (brand generated content) projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "creative-communication",
    "video-production",
    "social-performance-combo"
  ],
  "heroVisual": {
    "initial": "B",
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

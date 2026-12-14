import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "brand-identity-design",
  "name": "Brand Identity & Design",
  "category": "Strategy & Brand",
  "parent": null,
  "seoTitle": "Brand Identity & Design Services in Delhi NCR",
  "description": "Logo design, visual language and brand guidelines that turn a clear positioning into an identity people can recognise across channels. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Distinct by design.",
  "accent": "Consistent everywhere.",
  "intro": "Logo design, visual language and brand guidelines that turn a clear positioning into an identity people can recognise across channels.",
  "cta": "Discuss your project",
  "signals": [
    "Identity direction",
    "Logo systems",
    "Typography and colour"
  ],
  "overviewHeading": "Build a visual language, not a single mark.",
  "overview": "An identity needs to work in a small social avatar, a presentation and a full website. We design the relationships between logo, type, colour and imagery so the brand holds together at every scale.",
  "fit": "For new brands and businesses refreshing an identity that no longer reflects their offer.",
  "scopeIntro": "We define the deliverables around your positioning, existing identity and the places the new system must work. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Identity direction",
      "Explore visual territories that follow the brand strategy and suit the contexts in which the identity will appear."
    ],
    [
      "Logo systems",
      "Develop primary and supporting marks with practical variants for scale, contrast and placement."
    ],
    [
      "Typography and colour",
      "Define readable type relationships and a colour palette with usable combinations for digital and print."
    ],
    [
      "Guidelines and applications",
      "Document the system and demonstrate how it works in selected everyday communication materials."
    ]
  ],
  "tools": [
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    },
    {
      "name": "Blender",
      "logo": "blender",
      "role": "3D asset production"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "New brand identities",
      "A coordinated identity package for launching a new business or product brand."
    ],
    [
      "Identity refreshes",
      "Retain recognisable brand equity while addressing inconsistency and practical design limitations."
    ],
    [
      "Brand toolkits",
      "Templates and guidelines that help internal teams produce work with a consistent standard."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review positioning and practical use cases."
    ],
    [
      "Shape",
      "Present distinct identity directions."
    ],
    [
      "Create",
      "Refine the selected system and applications."
    ],
    [
      "Review & deliver",
      "Prepare guidelines and agreed file formats."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your positioning, existing identity and the places the new system must work, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The brand identity & design brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Will we receive different logo file formats?",
      "The delivery scope specifies vector and raster files, colour variants and usage guidance. We also document relevant font and asset licenses."
    ],
    [
      "Can you retain parts of our current identity?",
      "Yes. An audit helps distinguish recognisable elements worth keeping from inconsistent or impractical details that need refinement."
    ],
    [
      "What do you need to estimate the project?",
      "Share your positioning, existing identity and the places the new system must work. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate brand identity & design projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "brand-consultation",
    "creative-communication",
    "ui-ux-design"
  ],
  "heroVisual": {
    "initial": "B",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-design.webp",
    "primaryAlt": "Designer working on a digital tablet",
    "secondary": "/images/services/process-strategy.webp",
    "secondaryAlt": "Business team reviewing graphics around a meeting table"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

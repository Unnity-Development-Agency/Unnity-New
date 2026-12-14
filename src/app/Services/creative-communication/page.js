import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "creative-communication",
  "name": "Creative & Communication",
  "category": "Strategy & Brand",
  "parent": null,
  "seoTitle": "Creative & Communication Services in Delhi NCR",
  "description": "Campaign ideas, graphic design and brand communication that make one clear thought work across every customer touchpoint. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Make your message",
  "accent": "impossible to miss.",
  "intro": "Campaign ideas, graphic design and brand communication that make one clear thought work across every customer touchpoint.",
  "cta": "Discuss your project",
  "signals": [
    "Campaign concepts",
    "Creative direction",
    "Graphic design"
  ],
  "overviewHeading": "A strong idea deserves a coherent expression.",
  "overview": "When every channel tells a different story, even good design loses its impact. We connect your proposition, art direction and copy into a creative system that your team can actually use.",
  "fit": "For brand launches, seasonal campaigns and teams whose creative output has outgrown their original guidelines.",
  "scopeIntro": "We define the deliverables around your brand guidelines, campaign objective, required formats and approval team. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Campaign concepts",
      "Translate the proposition into a central idea, key visual and message hierarchy before adapting individual assets."
    ],
    [
      "Creative direction",
      "Set the photography, composition, typography and tone so production follows a deliberate visual language."
    ],
    [
      "Graphic design",
      "Create digital, print and presentation assets with the right formats, readable layouts and production specifications."
    ],
    [
      "Brand communication",
      "Develop headlines, supporting copy and calls to action that stay consistent across ads, landing pages and sales materials."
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
      "name": "Blender",
      "logo": "blender",
      "role": "3D asset production"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "Launch campaigns",
      "A coordinated set of messages and visual assets for introducing a product or repositioning an existing offer."
    ],
    [
      "Always-on creative",
      "A reusable design system for social posts, advertisements and recurring brand announcements."
    ],
    [
      "Sales communication",
      "Presentations, brochures and product explainers that help people understand the value before they speak to sales."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review the proposition and existing brand material."
    ],
    [
      "Shape",
      "Present creative territories with a clear rationale."
    ],
    [
      "Create",
      "Develop the selected idea across agreed formats."
    ],
    [
      "Review & deliver",
      "Check copy, artwork and export specifications."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your brand guidelines, campaign objective, required formats and approval team, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The creative & communication brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you work within our existing brand guidelines?",
      "Yes. We review the current identity, tone and asset library first. Any proposed departure is discussed before design, so a campaign can feel fresh without losing brand recognition."
    ],
    [
      "Are editable source files included?",
      "We agree the source files, export formats, font and image licenses, and usage requirements in the scope. Third-party assets may have separate licensing conditions."
    ],
    [
      "What do you need to estimate the project?",
      "Share your brand guidelines, campaign objective, required formats and approval team. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate creative & communication projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "brand-identity-design",
    "content-marketing",
    "meta-ads"
  ],
  "heroVisual": {
    "initial": "C",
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

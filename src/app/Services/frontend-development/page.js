import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "frontend-development",
  "name": "Frontend Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "Frontend Development Services in Delhi NCR",
  "description": "Responsive frontend development that turns approved designs into fast, accessible and maintainable website experiences. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Interfaces that feel right.",
  "accent": "On every screen.",
  "intro": "Responsive frontend development that turns approved designs into fast, accessible and maintainable website experiences.",
  "cta": "Plan your build",
  "signals": [
    "Responsive interfaces",
    "Component systems",
    "Interaction and accessibility"
  ],
  "overviewHeading": "The details are the experience.",
  "overview": "A layout is only the beginning. Navigation, keyboard access, loading states and responsive behaviour determine whether the interface works when real people use it. We build those details into the component system.",
  "fit": "For new websites, existing products that need a frontend refresh and teams turning a design system into production interfaces.",
  "scopeIntro": "We define the deliverables around your designs, existing codebase, content and required API connections. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Responsive interfaces",
      "Translate layouts into fluid components that preserve hierarchy and usability across screen sizes."
    ],
    [
      "Component systems",
      "Build reusable patterns with clear states so new pages can grow without visual drift."
    ],
    [
      "Interaction and accessibility",
      "Implement keyboard navigation, focus states, form feedback and motion that respects user preferences."
    ],
    [
      "Performance and integration",
      "Connect APIs and content while managing loading, errors and the weight of the page."
    ]
  ],
  "tools": [
    {
      "name": "React",
      "logo": "react",
      "role": "Interface components"
    },
    {
      "name": "Next.js",
      "logo": "nextjs",
      "role": "Web application framework"
    },
    {
      "name": "JavaScript",
      "logo": "javascript",
      "role": "Interactive experiences"
    },
    {
      "name": "TypeScript",
      "logo": "typescript",
      "role": "Typed application code"
    },
    {
      "name": "Tailwind CSS",
      "logo": "tailwindcss",
      "role": "Interface styling"
    },
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Marketing websites",
      "Build clear service and campaign experiences with search-friendly page structure."
    ],
    [
      "Product frontends",
      "Develop dashboards, forms and account interfaces around real data and user states."
    ],
    [
      "Interface migrations",
      "Modernise an existing frontend while preserving important journeys and content."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Review designs, content and integration requirements."
    ],
    [
      "Shape",
      "Define component boundaries and responsive behaviour."
    ],
    [
      "Create",
      "Implement interfaces and connected states."
    ],
    [
      "Review & deliver",
      "Validate devices, accessibility and page performance."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your designs, existing codebase, content and required API connections, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The frontend development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you develop from our Figma designs?",
      "Yes. We review the files, responsive requirements and missing interaction states before implementation. Any gaps are resolved with your team rather than guessed in code."
    ],
    [
      "Can you improve an existing frontend?",
      "Yes. We audit the current components and key journeys, then plan changes that preserve working features and minimise unnecessary rewrites."
    ],
    [
      "What do you need to estimate the project?",
      "Share your designs, existing codebase, content and required API connections. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate frontend development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "ui-ux-design",
    "backend-development",
    "threejs-development"
  ],
  "heroVisual": {
    "initial": "F",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-development.webp",
    "primaryAlt": "Software developer working with code on a laptop",
    "secondary": "/images/services/process-design.webp",
    "secondaryAlt": "Designer working on a digital tablet"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

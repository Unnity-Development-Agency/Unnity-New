import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "wix-development",
  "name": "Wix Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "Wix Development Services in Delhi NCR",
  "description": "Wix website design and development that connect clear page structure, responsive layouts and the business features your team needs to maintain. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "A polished website.",
  "accent": "A practical way to manage it.",
  "intro": "Wix website design and development that connect clear page structure, responsive layouts and the business features your team needs to maintain.",
  "cta": "Plan your build",
  "signals": [
    "Website structure and design",
    "Content and CMS setup",
    "Business features"
  ],
  "overviewHeading": "Make the platform work for the business.",
  "overview": "A managed website platform can simplify day-to-day ownership when it fits the requirements. We shape the information, design and supported functionality around the people who will use and update the site.",
  "fit": "For service businesses, portfolios and teams that want an approachable managed publishing setup.",
  "scopeIntro": "We define the deliverables around your existing Wix site, page requirements, editing needs and business features. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Website structure and design",
      "Plan pages, navigation and responsive layouts around the offer and customer journey."
    ],
    [
      "Content and CMS setup",
      "Organise the agreed editable content so updates follow a clear publishing process."
    ],
    [
      "Business features",
      "Configure supported forms, bookings, commerce or other features after checking plan and platform capabilities."
    ],
    [
      "Launch and training",
      "Review mobile behaviour, metadata and key actions, then walk the team through maintaining the site."
    ]
  ],
  "tools": [
    {
      "name": "Wix",
      "logo": "wix",
      "role": "Managed website platform"
    },
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    },
    {
      "name": "JavaScript",
      "logo": "javascript",
      "role": "Interactive experiences"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Service websites",
      "Present expertise, services and enquiry pathways in a coherent managed site."
    ],
    [
      "Portfolio experiences",
      "Organise projects and supporting information with a clear visual hierarchy."
    ],
    [
      "Business workflow connections",
      "Add suitable booking, form or integration features where the platform supports the required journey."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Confirm requirements and platform suitability."
    ],
    [
      "Shape",
      "Design the page structure and responsive direction."
    ],
    [
      "Create",
      "Build layouts and configure supported features."
    ],
    [
      "Review & deliver",
      "Check key journeys and provide an editing walkthrough."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your existing Wix site, page requirements, editing needs and business features, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The wix development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you redesign an existing Wix website?",
      "Yes. We assess the existing structure, content and platform setup before defining the redesign scope and any URL changes."
    ],
    [
      "Can Wix support every custom feature?",
      "No platform fits every requirement. We check the available capabilities and limitations first, and recommend a different approach where a critical workflow cannot be delivered appropriately."
    ],
    [
      "What do you need to estimate the project?",
      "Share your existing Wix site, page requirements, editing needs and business features. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate wix development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "ui-ux-design",
    "website-development",
    "seo-optimization"
  ],
  "heroVisual": {
    "initial": "W",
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

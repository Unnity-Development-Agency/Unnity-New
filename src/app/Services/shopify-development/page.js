import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "shopify-development",
  "name": "Shopify Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "Shopify Development Services in Delhi NCR",
  "description": "Shopify storefronts, custom theme development and integrations that connect brand expression with product discovery and everyday store operations. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "A storefront with character.",
  "accent": "A system ready to sell.",
  "intro": "Shopify storefronts, custom theme development and integrations that connect brand expression with product discovery and everyday store operations.",
  "cta": "Plan your build",
  "signals": [
    "Storefront and theme development",
    "Product and collection experience",
    "Apps and integrations"
  ],
  "overviewHeading": "Design the store around how people buy.",
  "overview": "A strong storefront makes the catalogue understandable and the buying journey coherent. We plan navigation, product detail and operational integrations together so the store works for customers and the team running it.",
  "fit": "For new Shopify stores, theme improvements and businesses reviewing their current ecommerce experience.",
  "scopeIntro": "We define the deliverables around your Shopify store, catalogue, theme, required apps and operational workflows. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Storefront and theme development",
      "Create or customise theme sections and templates around the approved brand and customer journey."
    ],
    [
      "Product and collection experience",
      "Organise navigation, filtering and product information around the catalogue and buying questions."
    ],
    [
      "Apps and integrations",
      "Review the apps, payments and operational connections the store needs, including recurring costs."
    ],
    [
      "Launch and ownership",
      "Check key purchase journeys and prepare editing guidance, account ownership and handover materials."
    ]
  ],
  "tools": [
    {
      "name": "Shopify",
      "logo": "shopify",
      "role": "Commerce platform"
    },
    {
      "name": "Liquid",
      "logo": null,
      "role": "Shopify theme templates"
    },
    {
      "name": "GraphQL",
      "logo": "graphql",
      "role": "API query language"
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
      "Brand-led stores",
      "Create a distinctive storefront while keeping product information and navigation clear."
    ],
    [
      "Theme improvements",
      "Refine existing templates, sections and mobile layouts without an unnecessary platform change."
    ],
    [
      "Connected commerce",
      "Link the store to agreed CRM, fulfilment or marketing systems with defined responsibilities."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Review catalogue, brand and operational requirements."
    ],
    [
      "Shape",
      "Design the storefront and select the theme approach."
    ],
    [
      "Create",
      "Develop templates and agreed integrations."
    ],
    [
      "Review & deliver",
      "Test purchase journeys and train the store team."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your Shopify store, catalogue, theme, required apps and operational workflows, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The shopify development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you customise an existing Shopify theme?",
      "Yes. We review its architecture and limitations before scoping changes. Theme upgrades and third-party app compatibility are considered alongside the requested design."
    ],
    [
      "Can every checkout element be customised?",
      "Checkout capabilities depend on the current Shopify plan, supported extension points and platform rules. We verify the available options before promising a particular change."
    ],
    [
      "What do you need to estimate the project?",
      "Share your Shopify store, catalogue, theme, required apps and operational workflows. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate shopify development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "woocommerce-development",
    "frontend-development",
    "ai-powered-website-development"
  ],
  "heroVisual": {
    "initial": "S",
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

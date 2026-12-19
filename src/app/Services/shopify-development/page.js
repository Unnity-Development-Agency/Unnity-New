import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "shopify-development",
  "name": "Shopify Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "Shopify Development Services in Delhi NCR",
  "description": "Custom Shopify development in Delhi NCR with hand-coded Liquid themes, editable sections, product filters, JavaScript cart features and app integrations.",
  "headline": "A storefront with character.",
  "accent": "A system ready to sell.",
  "intro": "Custom Shopify development in Delhi NCR with hand-coded Liquid themes, editable sections, product filters, JavaScript cart features and app integrations.",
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
      "Custom Shopify theme development",
      "Build a storefront from your Figma designs with responsive Liquid templates, HTML and CSS for the homepage, collections and product pages.",
      "shopify"
    ],
    [
      "Collection filters and product details",
      "Organise products by size, colour and availability. Add metafields for fit guides, materials and care instructions that vary by product.",
      "graphql"
    ],
    [
      "Shopify app integrations",
      "Connect reviews, shipping and email tools, test how order data moves between them and flag recurring app costs before installation.",
      "hubspot"
    ],
    [
      "Store testing and handover",
      "Test discounts, shipping rates and orders on mobile and desktop, then show your team how to manage products and edit theme sections.",
      "playwright"
    ],
    [
      "Custom Liquid sections",
      "Code reusable Shopify sections and blocks with Liquid and JSON settings so your team can edit banners, lookbooks and product highlights in the theme editor.",
      "liquid"
    ],
    [
      "Custom cart and variant logic",
      "Build JavaScript size selectors, stock messages and cart drawers that update quantities and totals without a full page reload.",
      "javascript"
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
      "What does your Shopify store need to handle from order to fulfilment? We review your Shopify catalogue, fulfilment workflow and the way customers find products."
    ],
    [
      "Shape",
      "Which features belong in the theme and which require an app? We plan collections, product templates and the theme changes needed for your storefront."
    ],
    [
      "Create",
      "How will your team edit product pages without changing code? We build the agreed theme sections and connect the store integrations."
    ],
    [
      "Review & deliver",
      "What happens when a test order succeeds, fails or needs a refund? We test the purchase journey and show your team how to update products and pages."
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
      "How do we test Shopify checkout before accepting real orders?",
      "Run a test order using a method supported by your payment setup. Check shipping, tax, inventory changes and confirmation email, then verify that live payment settings are restored before launch."
    ],
    [
      "What does our team need ready for a Shopify migration?",
      "Prepare product data, images, collections, URL mappings and app dependencies. Include a sample product with variants so you can verify options, pricing and stock before importing the full catalogue."
    ],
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
      "Yes. Unnity Media is based in New Delhi and can coordinate shopify development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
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

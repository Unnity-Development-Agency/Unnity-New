import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "woocommerce-development",
  "name": "WooCommerce Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "WooCommerce Development Services in Delhi NCR",
  "description": "WooCommerce development that brings product content, purchase journeys and operational integrations into a maintainable WordPress setup. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Commerce on WordPress.",
  "accent": "Built around your store.",
  "intro": "WooCommerce development that brings product content, purchase journeys and operational integrations into a maintainable WordPress setup.",
  "cta": "Plan your build",
  "signals": [
    "Store architecture",
    "Theme and interface development",
    "Commerce functionality"
  ],
  "overviewHeading": "Give content and commerce a shared foundation.",
  "overview": "WooCommerce can connect a rich content website with a product catalogue. We plan the theme, extensions and store workflows carefully so flexibility does not become unnecessary complexity.",
  "fit": "For WordPress businesses adding commerce, existing WooCommerce stores and teams needing a tailored catalogue experience.",
  "scopeIntro": "We define the deliverables around your WordPress setup, product catalogue, shipping rules and current extensions. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Store architecture",
      "Plan products, categories, content and the extensions required by the buying journey."
    ],
    [
      "Theme and interface development",
      "Build responsive store templates that preserve the brand and make product information easy to use."
    ],
    [
      "Commerce functionality",
      "Scope payments, shipping rules, account features and custom behaviour against supported integrations."
    ],
    [
      "Maintenance readiness",
      "Plan updates, backups, staging checks and ownership of hosting and third-party extensions."
    ]
  ],
  "tools": [
    {
      "name": "WooCommerce",
      "logo": "woocommerce",
      "role": "Commerce functionality"
    },
    {
      "name": "WordPress",
      "logo": "wordpress",
      "role": "Content management"
    },
    {
      "name": "JavaScript",
      "logo": "javascript",
      "role": "Interactive experiences"
    },
    {
      "name": "MySQL",
      "logo": "mysql",
      "role": "WordPress database"
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Content-led stores",
      "Connect guides, articles and product discovery in one coherent website."
    ],
    [
      "Custom catalogue journeys",
      "Shape product presentation and navigation around the way customers compare your offer."
    ],
    [
      "Store improvements",
      "Review plugin complexity, templates and purchase friction in an existing setup."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Review WordPress, catalogue and extension requirements."
    ],
    [
      "Shape",
      "Plan templates and the store configuration."
    ],
    [
      "Create",
      "Develop the theme and agreed custom functionality."
    ],
    [
      "Review & deliver",
      "Test checkout, updates and operational handover."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your WordPress setup, product catalogue, shipping rules and current extensions, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The woocommerce development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you work with our existing WordPress site?",
      "Yes, after reviewing the theme, hosting and plugin environment. We identify compatibility risks and decide whether to extend or simplify the current setup."
    ],
    [
      "Who manages plugin and hosting costs?",
      "The scope identifies paid extensions, hosting and other recurring services. Account ownership and renewal responsibilities are agreed before launch."
    ],
    [
      "What do you need to estimate the project?",
      "Share your WordPress setup, product catalogue, shipping rules and current extensions. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate woocommerce development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "shopify-development",
    "backend-development",
    "managed-it-services"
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

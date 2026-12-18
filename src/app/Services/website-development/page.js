import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "website-development",
  "name": "Website Development",
  "category": "Web & Apps",
  "parent": null,
  "seoTitle": "Website Development Services in Delhi NCR",
  "description": "Website design and development that connect a clear customer journey with the content, commerce and systems your team needs behind it. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "A better website.",
  "accent": "Built around your business.",
  "intro": "Website design and development that connect a clear customer journey with the content, commerce and systems your team needs behind it.",
  "cta": "Discuss your project",
  "signals": [
    "Experience and frontend",
    "Backend and integrations",
    "Commerce and content platforms"
  ],
  "overviewHeading": "A website is an experience and an operating system.",
  "overview": "People see the interface; your team relies on everything behind it. We plan both together, from the structure and visual design to content editing, data, integrations and a practical handover.",
  "fit": "For business websites, ecommerce storefronts, customer portals and considered redesigns of existing sites.",
  "scopeIntro": "We define the deliverables around your current website, required features, content readiness and target launch date. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Experience and frontend",
      "Plan the sitemap, content hierarchy and responsive interface so visitors understand the offer and can take the next step."
    ],
    [
      "Backend and integrations",
      "Connect the agreed data, authentication, payments, CRM and business workflows with clear error and permission handling."
    ],
    [
      "Commerce and content platforms",
      "Choose a suitable CMS or commerce foundation around editing needs, catalogue complexity and ongoing ownership."
    ],
    [
      "Launch, migration and care",
      "Plan metadata, redirects, device checks, deployment, documentation and the responsibilities for ongoing maintenance."
    ]
  ],
  "tools": [
    {
      "name": "Next.js",
      "logo": "nextjs",
      "role": "Web application framework"
    },
    {
      "name": "React",
      "logo": "react",
      "role": "Interface components"
    },
    {
      "name": "Node.js",
      "logo": "nodejs",
      "role": "Server-side workflows"
    },
    {
      "name": "Shopify",
      "logo": "shopify",
      "role": "Commerce platform"
    },
    {
      "name": "WordPress",
      "logo": "wordpress",
      "role": "Content management"
    },
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    }
  ],
  "solutionsHeading": "What We Can Create",
  "solutionsIntro": "Website, app and software development for businesses and organisations in Delhi NCR, including Gurugram, Noida and Faridabad.",
  "solutions": [
    [
      "Business & Brand Websites",
      "Give customers a clear path from a local search to an enquiry. We build responsive websites with service pages, location-specific content and a CMS your team can update.",
      "brand"
    ],
    [
      "Ecommerce Ecosystems",
      "Connect your Shopify or WooCommerce storefront to inventory, payments and shipping. Customers can find products, check out and track orders while your team manages fulfilment.",
      "commerce"
    ],
    [
      "Private & Government Portals",
      "We design portals for employees, customers and public services. Applicants can submit forms, upload documents and check their status. Reviewers get role-based access to approvals and reports.",
      "portal"
    ],
    [
      "Custom Mobile Apps",
      "Tell us what your users need to do. We turn your idea into an Android or iOS app, from the first prototype to bookings, payments, live updates and the admin tools behind them.",
      "phone"
    ],
    [
      "Personal AI Assistants",
      "Build an AI assistant around your own documents, calendar and routines. Ask it to find an answer, summarise a meeting or prepare a follow-up for you to review.",
      "ai"
    ],
    [
      "Business Process Automation",
      "Replace repeated data entry with connected workflows. A website enquiry can create a CRM record, notify the right salesperson and schedule a reminder if the lead needs a follow-up.",
      "flow"
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Define the audience, journeys, content and integrations."
    ],
    [
      "Shape",
      "Review responsive designs and platform decisions."
    ],
    [
      "Create",
      "Develop the interface and connected business systems."
    ],
    [
      "Review & deliver",
      "Validate, deploy and hand over the agreed scope."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your current website, required features, content readiness and target launch date, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The website development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Does website development include frontend and backend?",
      "The scope can cover both. A content website may use a managed CMS backend, while a portal may need custom APIs, authentication and a database. We establish the necessary architecture before quoting."
    ],
    [
      "Should we choose Shopify, WooCommerce, Wix or a custom build?",
      "The right choice depends on the customer journey, editing needs, integrations and ongoing costs. We compare those requirements before selecting a platform, rather than starting with a preferred tool."
    ],
    [
      "Can you redesign our site without losing important pages?",
      "We begin with a content and URL inventory, map retained pages and plan redirects for changed destinations. Staging and post-launch checks help identify migration issues; search performance can still fluctuate."
    ],
    [
      "What do you need to estimate the project?",
      "Share your current website, required features, content readiness and target launch date. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate website development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "frontend-development",
    "backend-development",
    "shopify-development"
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

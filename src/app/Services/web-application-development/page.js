import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "web-application-development",
  "name": "Web Application Development",
  "category": "Web & Apps",
  "parent": null,
  "seoTitle": "Web Application Development Services in Delhi NCR",
  "description": "Custom web applications, dashboards and customer portals designed around the roles, data and decisions that make your business work. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Turn a complex workflow",
  "accent": "into a usable product.",
  "intro": "Custom web applications, dashboards and customer portals designed around the roles, data and decisions that make your business work.",
  "cta": "Discuss your project",
  "signals": [
    "Product and workflow mapping",
    "Application interfaces",
    "Data and business logic"
  ],
  "overviewHeading": "Start with the workflow, then design the screens.",
  "overview": "An application needs more than a polished dashboard. We define user roles, business rules and data movement so the interface and system behaviour work together.",
  "fit": "For teams replacing manual processes, creating customer portals or building a product around a distinctive workflow.",
  "scopeIntro": "We define the deliverables around your current workflow, user roles, data sources and first-release priorities. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Product and workflow mapping",
      "Define the users, tasks, permissions and edge cases that shape the first release."
    ],
    [
      "Application interfaces",
      "Create responsive screens with usable forms, navigation and loading, empty and error states."
    ],
    [
      "Data and business logic",
      "Build the agreed API, database and workflow rules with validation and access boundaries."
    ],
    [
      "Integrations and release planning",
      "Connect external systems and define staging, testing, deployment and operational ownership."
    ]
  ],
  "tools": [
    {
      "name": "Next.js",
      "logo": "nextjs",
      "role": "Web application framework"
    },
    {
      "name": "TypeScript",
      "logo": "typescript",
      "role": "Typed application code"
    },
    {
      "name": "Node.js",
      "logo": "nodejs",
      "role": "Server-side workflows"
    },
    {
      "name": "PostgreSQL",
      "logo": "postgresql",
      "role": "Relational data"
    },
    {
      "name": "Docker",
      "logo": "docker",
      "role": "Deployment environments"
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Customer portals",
      "Give customers a clear place to manage account information, requests and agreed self-service actions."
    ],
    [
      "Operational dashboards",
      "Bring relevant business data and actions into a role-aware interface."
    ],
    [
      "Workflow products",
      "Build booking, approval or coordination tools around the actual process your team follows."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Map users, business rules and the first release."
    ],
    [
      "Shape",
      "Prototype the key workflows and review edge cases."
    ],
    [
      "Create",
      "Build the application, data layer and integrations."
    ],
    [
      "Review & deliver",
      "Test roles and release with operational documentation."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your current workflow, user roles, data sources and first-release priorities, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The web application development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you integrate with our existing software?",
      "We review the available APIs, data formats, permissions and provider limits before committing to an integration. The scope includes expected failure states and ownership of each connection."
    ],
    [
      "Will the application be built in stages?",
      "A staged release is often useful. We define a first release around complete, usable workflows and maintain a prioritised list of later improvements."
    ],
    [
      "What do you need to estimate the project?",
      "Share your current workflow, user roles, data sources and first-release priorities. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate web application development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "backend-development",
    "authentication-api-development",
    "ui-ux-design"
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

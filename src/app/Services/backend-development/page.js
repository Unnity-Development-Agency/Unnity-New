import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "backend-development",
  "name": "Backend Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "Backend Development Services in Delhi NCR",
  "description": "Backend services, databases and business logic that connect your interface to the information and workflows it needs. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "The systems behind",
  "accent": "a dependable experience.",
  "intro": "Backend services, databases and business logic that connect your interface to the information and workflows it needs.",
  "cta": "Plan your build",
  "signals": [
    "Data modelling",
    "Business logic and APIs",
    "Background workflows"
  ],
  "overviewHeading": "Build the rules before the system grows.",
  "overview": "Reliable software depends on clear data models, validation and ownership. We design the backend around the operations your product must support, including what happens when requests fail or arrive twice.",
  "fit": "For web products, customer portals and businesses connecting multiple systems through a maintainable server-side foundation.",
  "scopeIntro": "We define the deliverables around your business rules, data model, current stack and integration requirements. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Data modelling",
      "Define entities, relationships and data constraints around the actual business workflow."
    ],
    [
      "Business logic and APIs",
      "Implement validated operations with predictable responses and appropriate access checks."
    ],
    [
      "Background workflows",
      "Plan queues, scheduled jobs and integration handling where work should happen outside a page request."
    ],
    [
      "Operational readiness",
      "Include logging, environment configuration, backup responsibilities and deployment documentation in the agreed scope."
    ]
  ],
  "tools": [
    {
      "name": "Node.js",
      "logo": "nodejs",
      "role": "Server-side workflows"
    },
    {
      "name": "Python",
      "logo": "python",
      "role": "Data and automation"
    },
    {
      "name": "PostgreSQL",
      "logo": "postgresql",
      "role": "Relational data"
    },
    {
      "name": "MongoDB",
      "logo": "mongodb",
      "role": "Document data"
    },
    {
      "name": "Redis",
      "logo": "redis",
      "role": "Caching and queues"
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
      "Application backends",
      "Support customer accounts, records and transactional workflows behind a web or mobile interface."
    ],
    [
      "Integration services",
      "Connect data between systems with validation, error handling and explicit ownership."
    ],
    [
      "Automation foundations",
      "Build server-side workflows for recurring business operations and data processing."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Map business rules, data and external dependencies."
    ],
    [
      "Shape",
      "Design the API contracts and storage model."
    ],
    [
      "Create",
      "Implement operations and failure handling."
    ],
    [
      "Review & deliver",
      "Test boundaries and document deployment ownership."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your business rules, data model, current stack and integration requirements, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The backend development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Which backend technology should we use?",
      "We assess the current stack, team skills, workload and integrations before choosing. The aim is a maintainable fit, not the largest possible technology list."
    ],
    [
      "Can you work with an existing database?",
      "Yes, after reviewing its structure, access patterns and migration constraints. Changes should include a data migration and rollback plan where appropriate."
    ],
    [
      "What do you need to estimate the project?",
      "Share your business rules, data model, current stack and integration requirements. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate backend development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "authentication-api-development",
    "web-application-development",
    "managed-it-services"
  ],
  "heroVisual": {
    "initial": "B",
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

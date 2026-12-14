import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "managed-it-services",
  "name": "Managed IT Services",
  "category": "Web & Apps",
  "parent": null,
  "seoTitle": "Managed IT Services in Delhi NCR",
  "description": "Scoped maintenance, monitoring and operational support for the websites and application infrastructure your business depends on. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Keep the systems running.",
  "accent": "Keep ownership clear.",
  "intro": "Scoped maintenance, monitoring and operational support for the websites and application infrastructure your business depends on.",
  "cta": "Discuss your project",
  "signals": [
    "Environment assessment",
    "Maintenance planning",
    "Monitoring and backups"
  ],
  "overviewHeading": "Reliable operations need an agreed plan.",
  "overview": "Updates, backups and access management are easy to overlook until something fails. We review the environment and define the recurring work, escalation process and responsibilities it needs.",
  "fit": "For businesses that need a practical maintenance arrangement for an existing website or application environment.",
  "scopeIntro": "We define the deliverables around your technology stack, hosting setup, known issues and support expectations. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Environment assessment",
      "Document the hosting, domains, application dependencies and access responsibilities in the agreed scope."
    ],
    [
      "Maintenance planning",
      "Schedule appropriate updates and checks with a change process and rollback considerations."
    ],
    [
      "Monitoring and backups",
      "Define what should be monitored, what should be backed up and how recovery will be checked."
    ],
    [
      "Support and handover",
      "Establish issue reporting, response expectations and the limits of the support arrangement."
    ]
  ],
  "tools": [
    {
      "name": "Docker",
      "logo": "docker",
      "role": "Deployment environments"
    },
    {
      "name": "Git",
      "logo": "git",
      "role": "Version control"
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
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Website maintenance",
      "An agreed programme for application updates, routine checks and operational documentation."
    ],
    [
      "Application operations",
      "Support for deployment environments, monitoring and recurring infrastructure tasks."
    ],
    [
      "Ownership transitions",
      "Review inherited systems and organise access, documentation and maintenance priorities."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Assess the environment and known operational issues."
    ],
    [
      "Shape",
      "Agree scope, access and response expectations."
    ],
    [
      "Create",
      "Implement the planned maintenance and monitoring."
    ],
    [
      "Review & deliver",
      "Review incidents, changes and recovery readiness."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your technology stack, hosting setup, known issues and support expectations, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The managed it services brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Do you provide round-the-clock support?",
      "Support hours, response targets and escalation coverage are agreed in the service scope. No 24/7 commitment is implied without an explicit arrangement."
    ],
    [
      "Can you support a website built by another team?",
      "Potentially, after a technical review and access assessment. We need to understand the stack, dependencies, documentation and any constraints before accepting a maintenance scope."
    ],
    [
      "What do you need to estimate the project?",
      "Share your technology stack, hosting setup, known issues and support expectations. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate managed it services projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "backend-development",
    "website-development",
    "authentication-api-development"
  ],
  "heroVisual": {
    "initial": "M",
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

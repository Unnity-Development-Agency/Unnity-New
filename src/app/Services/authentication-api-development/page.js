import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "authentication-api-development",
  "name": "Authentication & API Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "Authentication & API Development Services in Delhi NCR",
  "description": "Authentication, authorisation and API integrations designed around your users, data boundaries and connected business systems.",
  "headline": "The right access.",
  "accent": "The right connection.",
  "intro": "Authentication, authorisation and API integrations designed around your users, data boundaries and connected business systems.",
  "cta": "Plan your build",
  "signals": [
    "Authentication journeys",
    "Roles and permissions",
    "API contracts"
  ],
  "overviewHeading": "Identity and access are part of the product.",
  "overview": "Signing in is only one step. A complete access model defines what each role can do, how sessions behave and how external systems exchange information without exposing more than they need.",
  "fit": "For account-based websites, applications connecting third-party services and teams replacing inconsistent access rules.",
  "scopeIntro": "We define the deliverables around your user roles, identity provider, API requirements and sensitive data boundaries. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Authentication journeys",
      "Design sign-in, registration, recovery and session states around the chosen identity provider.",
      "oauth"
    ],
    [
      "Roles and permissions",
      "Define and enforce access rules on the server, with appropriate resource-level checks.",
      "supabase"
    ],
    [
      "API contracts",
      "Create clear request and response structures with validation, errors and versioning considerations.",
      "graphql"
    ],
    [
      "Third-party integrations",
      "Connect approved services with scoped credentials, webhook verification and failure handling.",
      "postman"
    ],
    [
      "Multi-factor sign-in",
      "Add a second verification step and plan recovery for users who lose access to their registered device.",
      "firebase"
    ],
    [
      "Developer documentation",
      "Provide example requests, response formats and error explanations so client teams can integrate and test each endpoint.",
      "swagger"
    ]
  ],
  "tools": [
    {
      "name": "Firebase",
      "logo": "firebase",
      "role": "Identity and app services"
    },
    {
      "name": "Supabase",
      "logo": "supabase",
      "role": "Data and authentication"
    },
    {
      "name": "Node.js",
      "logo": "nodejs",
      "role": "Server-side workflows"
    },
    {
      "name": "GraphQL",
      "logo": "graphql",
      "role": "API query language"
    },
    {
      "name": "OAuth / OIDC",
      "logo": null,
      "role": "Identity protocols"
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Customer account systems",
      "Build a coherent identity journey with appropriate recovery and session behaviour."
    ],
    [
      "Role-based portals",
      "Give different users the actions and information their responsibilities require."
    ],
    [
      "Connected business tools",
      "Integrate CRM, payment, booking or other systems through documented interfaces."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Which users and applications need access to each resource? We identify who needs access, what each role can do and which systems hold user data."
    ],
    [
      "Shape",
      "How should a session start, expire and recover? We select identity providers and document sign-in, session and API requirements."
    ],
    [
      "Create",
      "What should a user see if a sign-in or verification step fails? We implement the approved authentication flows and connect them to protected endpoints."
    ],
    [
      "Review & deliver",
      "Can each role access only the records it needs? We test role boundaries and recovery flows, then hand over configuration guidance."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your user roles, identity provider, API requirements and sensitive data boundaries, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The authentication & api development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "How should we decide which staff roles need access?",
      "List the tasks each role performs and the records those tasks require. Review that permission matrix with the business owner before connecting it to your identity provider."
    ],
    [
      "What account recovery journeys should we review before launch?",
      "Walk through a forgotten password, an expired invitation and loss of access to a sign-in device. Agree on recovery ownership and user-facing guidance for each supported sign-in method."
    ],
    [
      "Should we build our own login system?",
      "A suitable managed identity provider can reduce implementation burden. We compare its capabilities and costs with your requirements before deciding whether custom work is needed."
    ],
    [
      "Do you store API keys in the frontend?",
      "Private credentials belong in appropriately protected server-side configuration. Public client identifiers are treated separately, and permissions are enforced by the backend or provider."
    ],
    [
      "What do you need to estimate the project?",
      "Share your user roles, identity provider, API requirements and sensitive data boundaries. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate authentication & api development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "backend-development",
    "app-development",
    "ai-chatbot-development"
  ],
  "heroVisual": {
    "initial": "A",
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

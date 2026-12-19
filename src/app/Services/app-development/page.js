import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "app-development",
  "name": "App Development",
  "category": "Web & Apps",
  "parent": null,
  "seoTitle": "App Development Services in Delhi NCR",
  "description": "iOS and Android application planning and development that connect useful features, intuitive journeys and the systems behind them.",
  "headline": "A mobile experience",
  "accent": "worth coming back to.",
  "intro": "iOS and Android application planning and development that connect useful features, intuitive journeys and the systems behind them.",
  "cta": "Discuss your project",
  "signals": [
    "Mobile product definition",
    "Interface and interaction design",
    "Application development"
  ],
  "overviewHeading": "Design around the moments that matter on mobile.",
  "overview": "An app should make a recurring task easier. We examine the reason people will open it, the information they need and the actions that must work reliably on a small screen.",
  "fit": "For customer-facing products, commerce experiences and business workflows that need a dedicated mobile interface.",
  "scopeIntro": "We define the deliverables around your mobile use cases, target platforms, backend systems and first-release priorities. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Mobile product definition",
      "Map the core use cases, platform needs and first-release priorities before expanding the feature list.",
      "android"
    ],
    [
      "Interface and interaction design",
      "Design navigation, forms and feedback around touch interaction and mobile context.",
      "figma"
    ],
    [
      "Application development",
      "Build the agreed screens and features, including appropriate loading, offline and permission states.",
      "react"
    ],
    [
      "Backend and release integration",
      "Connect accounts and data, test the app journey and plan store submission and ownership requirements.",
      "nodejs"
    ],
    [
      "Push notifications",
      "Set up opt-in reminders and order updates that open the relevant screen and respect user notification preferences.",
      "firebase"
    ],
    [
      "Offline behaviour",
      "Decide which records stay available without a connection and show users when pending changes have synced successfully.",
      "apple"
    ]
  ],
  "tools": [
    {
      "name": "React",
      "logo": "react",
      "role": "Interface components"
    },
    {
      "name": "TypeScript",
      "logo": "typescript",
      "role": "Typed application code"
    },
    {
      "name": "Firebase",
      "logo": "firebase",
      "role": "Identity and app services"
    },
    {
      "name": "Node.js",
      "logo": "nodejs",
      "role": "Server-side workflows"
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
      "Customer applications",
      "Give returning customers a focused way to access products, services or account information."
    ],
    [
      "Commerce companions",
      "Connect product discovery, wishlists and order-related journeys to the existing commerce system."
    ],
    [
      "Operational mobile tools",
      "Support field teams or internal users with task-specific mobile workflows."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Which customer task belongs in the first app release? We identify the first mobile journey worth releasing and the platforms it needs to support."
    ],
    [
      "Shape",
      "How should the app behave when a permission is declined? We prototype core screens and check what users see when data is missing or a request fails."
    ],
    [
      "Create",
      "Can a tester complete the core journey with realistic data? We build the app and connect approved services using realistic test data."
    ],
    [
      "Review & deliver",
      "Which devices and release accounts are needed for launch? We check the core journey on agreed devices and prepare the release handover."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your mobile use cases, target platforms, backend systems and first-release priorities, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The app development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "What should we include in the first version of a mobile app?",
      "Choose one task a real user needs to complete end to end, such as booking an appointment. Prioritise the screens, backend operations and recovery steps required for that task."
    ],
    [
      "Who should own the app store accounts and ongoing services?",
      "Identify the business owner for store accounts, hosting, notifications and analytics before release. Document billing and team access so future updates do not depend on a single developer."
    ],
    [
      "Can you build for both iOS and Android?",
      "Yes, the platform scope is agreed at the start. We assess shared-code and platform-specific requirements based on features, performance needs and long-term maintenance."
    ],
    [
      "Are app-store approvals guaranteed?",
      "No. Stores review submissions under their own requirements. We plan the release materials and address implementation issues within scope, but approval remains the platform’s decision."
    ],
    [
      "What do you need to estimate the project?",
      "Share your mobile use cases, target platforms, backend systems and first-release priorities. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate app development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "authentication-api-development",
    "backend-development",
    "ui-ux-design"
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

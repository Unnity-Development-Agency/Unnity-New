import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "ui-ux-design",
  "name": "UI/UX Design",
  "category": "Web & Apps",
  "parent": null,
  "seoTitle": "UI/UX Design Services in Delhi NCR",
  "description": "User experience and interface design that turn complex requirements into clear journeys, readable screens and a consistent product language.",
  "headline": "Make the next step",
  "accent": "feel obvious.",
  "intro": "User experience and interface design that turn complex requirements into clear journeys, readable screens and a consistent product language.",
  "cta": "Discuss your project",
  "signals": [
    "Experience audit",
    "Information architecture",
    "Interface design"
  ],
  "overviewHeading": "Clarity is a design decision.",
  "overview": "People should not need to understand your internal structure to use your product. We map the tasks and information they need, then design an interface that supports those decisions.",
  "fit": "For websites, applications and digital products that need a clearer structure or a more coherent visual system.",
  "scopeIntro": "We define the deliverables around your users, current product, priority journeys and existing design assets. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Experience audit",
      "Review the existing journey, friction points and inconsistencies against the users’ actual tasks.",
      "googleanalytics"
    ],
    [
      "Information architecture",
      "Organise pages, navigation and content around findability and decision-making.",
      "notion"
    ],
    [
      "Interface design",
      "Develop responsive layouts, component states and visual hierarchy using the existing brand language.",
      "figma"
    ],
    [
      "Prototypes and handover",
      "Create reviewable interactions and document behaviour so implementation preserves the design intent.",
      "xd"
    ],
    [
      "Usability testing",
      "Observe users completing key tasks in a prototype and prioritise changes where people hesitate, make mistakes or abandon a step.",
      "chrome"
    ],
    [
      "Design system library",
      "Document colours, spacing and reusable components with interaction states so designers and developers can build consistent screens.",
      "storybook"
    ]
  ],
  "tools": [
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    },
    {
      "name": "React",
      "logo": "react",
      "role": "Interface components"
    },
    {
      "name": "TypeScript",
      "logo": "typescript",
      "role": "Typed application code"
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Website experience design",
      "Structure service, product and enquiry pages around a coherent customer journey."
    ],
    [
      "Product interfaces",
      "Design dashboards, forms and role-based workflows with useful feedback states."
    ],
    [
      "Design systems",
      "Create reusable components and rules that help a growing product stay consistent."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Where do people get stuck while trying to finish a task? We review the screens people use today and identify where they hesitate or abandon a task."
    ],
    [
      "Shape",
      "Can a first-time visitor find the next step in the prototype? We map the user journey and build a clickable prototype for the decisions that need testing."
    ],
    [
      "Create",
      "What does a user see while waiting or after entering invalid details? We design responsive screens, including loading, empty and error states for each key interaction."
    ],
    [
      "Review & deliver",
      "What will developers receive to implement each interaction? We review usability feedback and hand over component specifications and interaction notes to developers."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your users, current product, priority journeys and existing design assets, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The ui/ux design brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "What is the difference between a wireframe and a clickable prototype?",
      "A wireframe shows what belongs on a screen. A clickable prototype links screens into a task, such as requesting a quote, so you can test navigation before development."
    ],
    [
      "What should developers receive from a UI design handoff?",
      "Ask for responsive layouts, reusable components and examples of loading, empty, error and success states. Include notes for keyboard focus and what happens after each important action."
    ],
    [
      "Does UI/UX design include development?",
      "Design and development can be combined, but they are separate scopes. A design engagement specifies the screens, prototypes, components and handover materials to be delivered."
    ],
    [
      "Can you use our current brand system?",
      "Yes. We review the typography, colours and existing components and extend them thoughtfully. Any proposed brand changes are discussed explicitly."
    ],
    [
      "What do you need to estimate the project?",
      "Share your users, current product, priority journeys and existing design assets. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate ui/ux design projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "frontend-development",
    "app-development",
    "brand-identity-design"
  ],
  "heroVisual": {
    "initial": "U",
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

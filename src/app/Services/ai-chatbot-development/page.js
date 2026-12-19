import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "ai-chatbot-development",
  "name": "AI Chatbot Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "AI Chatbot Development Services in Delhi NCR",
  "description": "AI-assisted website conversations built around approved knowledge, defined tasks and responsible handover to your team.",
  "headline": "Useful answers.",
  "accent": "A clear route to a human.",
  "intro": "AI-assisted website conversations built around approved knowledge, defined tasks and responsible handover to your team.",
  "cta": "Plan your build",
  "signals": [
    "Conversation and task design",
    "Knowledge integration",
    "Interface and system connections"
  ],
  "overviewHeading": "A chatbot needs boundaries as well as intelligence.",
  "overview": "A useful assistant knows where its answers come from and what it should not do. We define the knowledge source, supported tasks and escalation paths before connecting a model to the interface.",
  "fit": "For businesses handling repeat questions, product discovery or lead qualification where an assisted conversation can reduce friction.",
  "scopeIntro": "We define the deliverables around your knowledge sources, repeat questions, supported actions and escalation process. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Conversation and task design",
      "Define the questions the assistant should help with and the actions it is allowed to perform.",
      "openai"
    ],
    [
      "Knowledge integration",
      "Connect approved content and retrieval sources with an update process and access boundaries.",
      "postgresql"
    ],
    [
      "Interface and system connections",
      "Build the chat experience and agreed CRM or support integrations with clear loading and failure states.",
      "whatsapp"
    ],
    [
      "Evaluation and handover",
      "Test representative questions, refusal boundaries and human escalation before release.",
      "googlesheets"
    ],
    [
      "Human support handoff",
      "Route unresolved questions to a support agent with the conversation summary and the details the customer has already provided.",
      "hubspot"
    ],
    [
      "Multilingual conversations",
      "Prepare examples in the languages your customers use and check product names, local wording and fallback replies with your team.",
      "gemini"
    ]
  ],
  "tools": [
    {
      "name": "OpenAI API",
      "logo": "openai",
      "role": "AI integrations"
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
      "name": "React",
      "logo": "react",
      "role": "Interface components"
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Support assistants",
      "Answer appropriate repeat questions from approved documentation and route unresolved issues to support."
    ],
    [
      "Product discovery",
      "Help visitors explore relevant options using the available product information."
    ],
    [
      "Lead qualification",
      "Collect useful enquiry context with clear consent and a defined handover workflow."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "Which support questions can your chatbot answer from approved material? We collect common support questions and identify the approved sources a chatbot can use."
    ],
    [
      "Shape",
      "When should the conversation move to a human agent? We map conversation paths, including when the bot should ask for clarification or contact a person."
    ],
    [
      "Create",
      "Which actions can the assistant safely complete for a customer? We connect the chat interface to approved knowledge sources and business integrations."
    ],
    [
      "Review & deliver",
      "How does the bot respond when its sources lack an answer? We check answer quality and handoff behaviour against realistic customer conversations."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your knowledge sources, repeat questions, supported actions and escalation process, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The ai chatbot development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "What happens if the chatbot cannot find an approved answer?",
      "Give it a clear fallback and a route to a person. For an order-specific question, agree what details it can request and what context should accompany the handoff."
    ],
    [
      "How do we test a website chatbot before launch?",
      "Build a test set from real customer questions, ambiguous requests and topics outside its remit. Check the answer against approved sources and record whether the bot should answer, clarify or escalate."
    ],
    [
      "Will the chatbot always answer correctly?",
      "No AI system can guarantee that. We limit the scope, use approved knowledge, evaluate representative questions and provide a clear fallback when the answer is uncertain or outside the assistant’s role."
    ],
    [
      "Can it access customer or order information?",
      "Only through an explicitly scoped integration with appropriate authentication and permissions. Sensitive information should not be exposed simply because someone asks for it in chat."
    ],
    [
      "What do you need to estimate the project?",
      "Share your knowledge sources, repeat questions, supported actions and escalation process. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate ai chatbot development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "authentication-api-development",
    "ai-powered-website-development",
    "backend-development"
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

import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "reputation-management",
  "name": "Reputation Management",
  "category": "Strategy & Brand",
  "parent": null,
  "seoTitle": "Reputation Management Services in Delhi NCR",
  "description": "A structured approach to reviews, public feedback and brand conversations, with response guidance and escalation routes your team can use.",
  "headline": "Listen carefully.",
  "accent": "Respond with clarity.",
  "intro": "A structured approach to reviews, public feedback and brand conversations, with response guidance and escalation routes your team can use.",
  "cta": "Discuss your project",
  "signals": [
    "Reputation audit",
    "Listening and triage",
    "Response playbooks"
  ],
  "overviewHeading": "Trust is built in the response.",
  "overview": "Customer concerns become harder to manage when ownership is unclear. We help organise listening, response standards and escalation so the right issue reaches the right person.",
  "fit": "For businesses managing reviews across channels or looking to make customer communication more consistent.",
  "scopeIntro": "We define the deliverables around the profiles you manage, recurring issues and your internal response owners. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Reputation audit",
      "Review public profiles, recurring feedback themes and inconsistencies in how the brand is represented.",
      "google"
    ],
    [
      "Listening and triage",
      "Define the channels, issue categories and review cadence that fit your business.",
      "instagram"
    ],
    [
      "Response playbooks",
      "Prepare respectful response principles and examples for common issues without disclosing customer information.",
      "messenger"
    ],
    [
      "Escalation workflows",
      "Identify who investigates complaints, approves sensitive responses and follows through on resolution.",
      "slack"
    ],
    [
      "Review response templates",
      "Prepare replies for positive reviews, delivery delays and unresolved complaints, including when to move a conversation to private support.",
      "facebook"
    ],
    [
      "Recurring complaint reports",
      "Group feedback by issue and channel so your support team can assign owners and track whether the same complaints return.",
      "googlesheets"
    ]
  ],
  "tools": [
    {
      "name": "Google",
      "logo": "google",
      "role": "Search ecosystem"
    },
    {
      "name": "Google Sheets",
      "logo": "googlesheets",
      "role": "Planning and reporting"
    },
    {
      "name": "HubSpot",
      "logo": "hubspot",
      "role": "CRM workflows"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "Review response systems",
      "A practical framework for acknowledging praise, investigating complaints and closing the loop."
    ],
    [
      "Profile consistency",
      "Review key business information and brand presentation across agreed public listings."
    ],
    [
      "Issue readiness",
      "Prepare internal contacts and response approvals before a sensitive public conversation develops."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "What do customers repeatedly mention in reviews of your business? We review business profiles and customer feedback to identify recurring concerns."
    ],
    [
      "Shape",
      "Which complaints need a manager and which can your support team answer? We group issues by urgency and agree who can respond or approve an escalation."
    ],
    [
      "Create",
      "How should staff respond when an issue needs private follow-up? We write response guidance for routine reviews and sensitive complaints."
    ],
    [
      "Review & deliver",
      "Which recurring problems should reach the operations team? We review recurring issues with your team and update the response workflow."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with the profiles you manage, recurring issues and your internal response owners, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The reputation management brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "How should we respond to a negative review about a real order?",
      "Acknowledge the specific concern and give the customer a private route to share order details. Assign an owner to resolve the issue and record the outcome for the support team."
    ],
    [
      "Can review feedback help improve our local business operations?",
      "Group feedback by location and issue, such as wait time, delivery or billing. Repeated reports at one branch give its manager a clearer action than an overall star average."
    ],
    [
      "Can you remove negative reviews?",
      "We do not promise removal of genuine criticism or manufacture positive reviews. Content that appears to violate a platform policy can be documented and submitted through that platform’s reporting process."
    ],
    [
      "Do you handle every customer complaint?",
      "The scope defines monitored channels, response windows and escalation responsibilities. Your team remains responsible for verifying facts and resolving the underlying customer issue."
    ],
    [
      "What do you need to estimate the project?",
      "Share the profiles you manage, recurring issues and your internal response owners. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate reputation management projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "social-media-marketing",
    "brand-consultation",
    "content-marketing"
  ],
  "heroVisual": {
    "initial": "R",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-design.webp",
    "primaryAlt": "Designer working on a digital tablet",
    "secondary": "/images/services/process-strategy.webp",
    "secondaryAlt": "Business team reviewing graphics around a meeting table"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

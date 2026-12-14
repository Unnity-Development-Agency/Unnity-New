import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "linkedin-ads",
  "name": "Linkedin Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Linkedin Ads Services in Delhi NCR",
  "description": "B2B campaign strategy and professional audience planning that connect your expertise to the decision makers most relevant to your offer. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Start the right",
  "accent": "business conversations.",
  "intro": "B2B campaign strategy and professional audience planning that connect your expertise to the decision makers most relevant to your offer.",
  "cta": "Plan your campaign",
  "signals": [
    "B2B campaign strategy",
    "Professional audience planning",
    "Business-focused creative"
  ],
  "overviewHeading": "A business audience needs a business reason.",
  "overview": "Professional targeting only helps when the message is useful. We connect the buying committee, business problem and content offer to a campaign your sales team can follow up.",
  "fit": "For B2B services, enterprise products and organisations with considered sales cycles.",
  "scopeIntro": "We define the deliverables around your ideal customer profile, offer, sales cycle and CRM workflow. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "B2B campaign strategy",
      "Map business goals, account segments and the roles involved in evaluating your offer."
    ],
    [
      "Professional audience planning",
      "Translate the target customer profile into relevant company and role-based campaign criteria."
    ],
    [
      "Business-focused creative",
      "Develop clear offers, thought-leadership angles and supporting assets for professional contexts."
    ],
    [
      "Lead generation",
      "Plan forms, qualification fields and CRM handover so interest becomes a useful conversation."
    ]
  ],
  "tools": [
    {
      "name": "LinkedIn Campaign Manager",
      "logo": "linkedin",
      "role": "Professional audiences"
    },
    {
      "name": "HubSpot",
      "logo": "hubspot",
      "role": "CRM workflows"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    },
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    }
  ],
  "solutionsHeading": "Give the campaign a clear role.",
  "solutions": [
    [
      "Demand generation",
      "Introduce a proposition through insight-led content and relevant business use cases."
    ],
    [
      "Event promotion",
      "Reach appropriate professionals with a clear reason to attend a webinar or industry session."
    ],
    [
      "Account-focused programmes",
      "Coordinate messages and follow-up around a defined set of target business segments."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Clarify the ideal customer and sales cycle."
    ],
    [
      "Shape",
      "Build the offer, audience plan and creative brief."
    ],
    [
      "Create",
      "Launch campaigns and verify lead handover."
    ],
    [
      "Review & deliver",
      "Review relevance and sales feedback before scaling."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your ideal customer profile, offer, sales cycle and CRM workflow, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The linkedin ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Is LinkedIn suitable for every business?",
      "It is most useful when professional context is central to the buying decision. We assess the audience, offer value and sales process before recommending a campaign."
    ],
    [
      "Can leads be connected to our CRM?",
      "We can scope the available integration or export workflow after reviewing your tools, permissions and data requirements. Lead ownership and follow-up should be agreed before launch."
    ],
    [
      "What do you need to estimate the project?",
      "Share your ideal customer profile, offer, sales cycle and CRM workflow. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate linkedin ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "content-marketing",
    "brand-consultation",
    "web-application-development"
  ],
  "heroVisual": {
    "initial": "L",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-performance.webp",
    "primaryAlt": "Campaign analysis on a laptop with a chart",
    "secondary": "/images/services/process-strategy.webp",
    "secondaryAlt": "Business team reviewing graphics around a meeting table"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

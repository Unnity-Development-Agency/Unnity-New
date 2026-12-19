import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "linkedin-ads",
  "name": "LinkedIn Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "LinkedIn Ads Services in Delhi NCR",
  "description": "B2B campaign strategy and professional audience planning that connect your expertise to the decision makers most relevant to your offer.",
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
      "Map business goals, account segments and the roles involved in evaluating your offer.",
      "linkedin"
    ],
    [
      "Professional audience planning",
      "Translate the target customer profile into relevant company and role-based campaign criteria.",
      "googleanalytics"
    ],
    [
      "Business-focused creative",
      "Develop clear offers, thought-leadership angles and supporting assets for professional contexts.",
      "canva"
    ],
    [
      "Lead generation",
      "Plan forms, qualification fields and CRM handover so interest becomes a useful conversation.",
      "hubspot"
    ],
    [
      "Account targeting",
      "Organise priority companies by industry and buying role so decision makers see a message relevant to their business.",
      "googlesheets"
    ],
    [
      "Lead form handoff",
      "Choose qualifying questions, test lead delivery and give sales teams the campaign context they need for follow-up.",
      "slack"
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
      "Who influences the purchase and who approves the budget? We define the roles, companies and buying committees your LinkedIn campaign needs to reach."
    ],
    [
      "Shape",
      "What would make a decision maker share their business contact details? We match a specific offer to professional audiences and choose a lead form or landing page."
    ],
    [
      "Create",
      "Where does a new LinkedIn lead go after submitting the form? We build the ads and check that enquiries reach the right sales owner."
    ],
    [
      "Review & deliver",
      "Are the people responding a good fit for your sales pipeline? We review lead relevance with your sales team before expanding targeting or spend."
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
      "What should a B2B lead form ask beyond contact details?",
      "Choose a question your sales team will actually use, such as buying timeframe or the problem the prospect wants to solve. Keep the form short enough to complete on a phone."
    ],
    [
      "Why can my team see the campaign but not download its leads?",
      "Check both ad-account access and the company Page role. LinkedIn manages lead access separately from viewing campaign results. Test the handoff with the person responsible for follow-up."
    ],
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
      "Yes. Unnity Media is based in New Delhi and can coordinate linkedin ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "content-marketing",
    "brand-consultation",
    "google-ads"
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

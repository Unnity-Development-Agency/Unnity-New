import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "google-ads",
  "name": "Google Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Google Ads Services in Delhi NCR",
  "description": "Google Ads strategy, Search and Display campaigns, landing-page alignment and conversion measurement built around the actions that matter to your business. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Be there when intent",
  "accent": "becomes action.",
  "intro": "Google Ads strategy, Search and Display campaigns, landing-page alignment and conversion measurement built around the actions that matter to your business.",
  "cta": "Plan your campaign",
  "signals": [
    "Search strategy",
    "Campaign management",
    "Display and remarketing"
  ],
  "overviewHeading": "Meet demand with a clearer path to conversion.",
  "overview": "A search query reveals a need. We connect that intent to a relevant message, a useful destination and a measurement plan that distinguishes attention from qualified enquiries.",
  "fit": "For service businesses, ecommerce teams and brands seeking a more disciplined paid search programme.",
  "scopeIntro": "We define the deliverables around your account history, target services, landing pages and definition of a qualified lead. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Search strategy",
      "Organise keywords, match approaches and exclusions around services, products and customer intent."
    ],
    [
      "Campaign management",
      "Structure campaigns, budgets and ad assets so performance can be reviewed against the right objective."
    ],
    [
      "Display and remarketing",
      "Plan supporting audience activity where it fits the journey and available consent-based data."
    ],
    [
      "Conversion optimisation",
      "Review landing pages, lead quality and tracking so decisions reflect useful actions rather than clicks alone."
    ]
  ],
  "tools": [
    {
      "name": "Google Ads",
      "logo": "googleads",
      "role": "Paid search and media"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    },
    {
      "name": "Search Console",
      "logo": "googlesearchconsole",
      "role": "Search diagnostics"
    }
  ],
  "solutionsHeading": "Give the campaign a clear role.",
  "solutions": [
    [
      "Lead generation",
      "Connect relevant searches to focused service pages and enquiry journeys."
    ],
    [
      "Product discovery",
      "Build a product-led campaign plan around catalogue readiness, margins and buying intent."
    ],
    [
      "Account improvement",
      "Review search terms, structure and conversion signals before increasing spend."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review account history, goals and conversion setup."
    ],
    [
      "Shape",
      "Build intent groups and landing-page recommendations."
    ],
    [
      "Create",
      "Launch agreed campaigns with budget controls."
    ],
    [
      "Review & deliver",
      "Review search terms, lead quality and next experiments."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your account history, target services, landing pages and definition of a qualified lead, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The google ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Is advertising spend included in your fee?",
      "Media spend and agency work are scoped separately. The proposal should identify the platform budget, management work, creative requirements and any tracking or landing-page development."
    ],
    [
      "Can you improve an existing account?",
      "Yes. We review account structure, search terms, conversion settings and lead quality before recommending changes. Results depend on competition, offer, budget and the wider customer journey."
    ],
    [
      "What do you need to estimate the project?",
      "Share your account history, target services, landing pages and definition of a qualified lead. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate google ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "website-development",
    "seo-optimization",
    "meta-ads"
  ],
  "heroVisual": {
    "initial": "G",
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

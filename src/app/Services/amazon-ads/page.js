import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "amazon-ads",
  "name": "Amazon Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Amazon Ads Services in Delhi NCR",
  "description": "Amazon advertising strategy that connects product readiness, search intent and campaign organisation around your catalogue. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Meet shoppers",
  "accent": "closer to the purchase.",
  "intro": "Amazon advertising strategy that connects product readiness, search intent and campaign organisation around your catalogue.",
  "cta": "Plan your campaign",
  "signals": [
    "Catalogue and account review",
    "Product and budget priorities",
    "Campaign activation"
  ],
  "overviewHeading": "Product visibility needs retail readiness.",
  "overview": "A campaign cannot resolve an unclear product page or unavailable stock. We review catalogue foundations alongside advertising so promoted products are ready for shoppers.",
  "fit": "For brands and sellers looking for a more structured Amazon Ads programme, with campaign access confirmed before activation.",
  "scopeIntro": "We define the deliverables around your Amazon Ads account, catalogue, stock priorities and commercial targets. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Catalogue and account review",
      "Amazon Ads planning starts with account access, product information and the eligibility of the catalogue you want to promote."
    ],
    [
      "Product and budget priorities",
      "Define the product groups, commercial objectives and budget boundaries for search terms-led activity."
    ],
    [
      "Campaign activation",
      "Prepare the agreed assets and settings for available Amazon Ads options, with checks before spend begins."
    ],
    [
      "Performance review",
      "Read advertising outcomes alongside stock and margin. Use the findings to decide what to improve, pause or test next."
    ]
  ],
  "tools": [
    {
      "name": "Amazon Ads",
      "logo": "amazon",
      "role": "Marketplace campaigns"
    },
    {
      "name": "Google Sheets",
      "logo": "googlesheets",
      "role": "Planning and reporting"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    }
  ],
  "solutionsHeading": "Give the campaign a clear role.",
  "solutions": [
    [
      "Marketplace catalogue growth",
      "An established seller could prioritise a group of retail-ready products before expanding campaigns."
    ],
    [
      "Catalogue prioritisation",
      "Use category and product intent to organise discovery. Build a manageable starting scope instead of promoting every product at once."
    ],
    [
      "Retail campaign reviews",
      "Make the listing answer the shopper’s next question. Connect campaign observations to practical merchandising decisions."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review Amazon Ads access, catalogue and business goals."
    ],
    [
      "Shape",
      "Select products and define product detail priorities."
    ],
    [
      "Create",
      "Prepare assets and launch the eligible campaign scope."
    ],
    [
      "Review & deliver",
      "Review sales signals signals, stock and budget decisions."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your Amazon Ads account, catalogue, stock priorities and commercial targets, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The amazon ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you manage campaigns for an existing Amazon seller account?",
      "Yes. We review account permissions, catalogue condition and available campaign options before defining the scope. Product content and operational changes are agreed separately."
    ],
    [
      "Are marketplace fees and advertising spend included?",
      "Platform charges, advertising spend and agency work are separate cost categories. The proposal identifies the work we deliver and the budgets or fees paid to the platform."
    ],
    [
      "Can you promise a specific sales result?",
      "No. Sales also depend on price, stock, reviews, competition and fulfilment. Campaign reviews should consider these factors alongside the advertising data."
    ],
    [
      "What do you need to estimate the project?",
      "Share your Amazon Ads account, catalogue, stock priorities and commercial targets. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate amazon ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "creative-communication",
    "shopify-development",
    "google-ads"
  ],
  "heroVisual": {
    "initial": "A",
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

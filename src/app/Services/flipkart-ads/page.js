import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "flipkart-ads",
  "name": "Flipkart Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Flipkart Ads Services in Delhi NCR",
  "description": "Flipkart campaign planning and catalogue-led advertising that connect product selection, retail moments and spend review. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Make your catalogue",
  "accent": "easier to discover.",
  "intro": "Flipkart campaign planning and catalogue-led advertising that connect product selection, retail moments and spend review.",
  "cta": "Plan your campaign",
  "signals": [
    "Catalogue and account review",
    "Product and budget priorities",
    "Campaign activation"
  ],
  "overviewHeading": "Choose the right products before buying attention.",
  "overview": "We examine the products, listing quality and business priorities behind a campaign so advertising supports a coherent catalogue strategy.",
  "fit": "For brands and sellers looking for a more structured Flipkart Ads programme, with campaign access confirmed before activation.",
  "scopeIntro": "We define the deliverables around your Flipkart Ads account, catalogue, stock priorities and commercial targets. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Catalogue and account review",
      "Flipkart Ads planning starts with account access, product information and the eligibility of the catalogue you want to promote."
    ],
    [
      "Product and budget priorities",
      "Define the product groups, commercial objectives and budget boundaries for catalogue-led activity."
    ],
    [
      "Campaign activation",
      "Prepare the agreed assets and settings for available Flipkart Ads options, with checks before spend begins."
    ],
    [
      "Performance review",
      "Review product-level outcomes and the next actions. Use the findings to decide what to improve, pause or test next."
    ]
  ],
  "tools": [
    {
      "name": "Flipkart Ads",
      "logo": null,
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
      "Focused marketplace launches",
      "A seller introducing a new range could align listing preparation, inventory and an initial advertising plan."
    ],
    [
      "Catalogue prioritisation",
      "Prioritise products with clear information and available inventory. Build a manageable starting scope instead of promoting every product at once."
    ],
    [
      "Retail campaign reviews",
      "Plan eligible campaign activity around relevant shopping moments. Connect campaign observations to practical merchandising decisions."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review Flipkart Ads access, catalogue and business goals."
    ],
    [
      "Shape",
      "Select products and define placement priorities."
    ],
    [
      "Create",
      "Prepare assets and launch the eligible campaign scope."
    ],
    [
      "Review & deliver",
      "Review review signals, stock and budget decisions."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your Flipkart Ads account, catalogue, stock priorities and commercial targets, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The flipkart ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Do you also improve product listings?",
      "Listing recommendations can accompany the advertising review. Copy, imagery and catalogue updates are included only when explicitly scoped."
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
      "Share your Flipkart Ads account, catalogue, stock priorities and commercial targets. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate flipkart ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "creative-communication",
    "shopify-development",
    "google-ads"
  ],
  "heroVisual": {
    "initial": "F",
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

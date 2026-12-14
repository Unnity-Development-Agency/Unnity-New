import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "meesho-ads",
  "name": "Meesho Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Meesho Ads Services in Delhi NCR",
  "description": "Meesho advertising planning that puts catalogue clarity, product selection and practical budget review at the centre of the work. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Give your products",
  "accent": "a clearer route to shoppers.",
  "intro": "Meesho advertising planning that puts catalogue clarity, product selection and practical budget review at the centre of the work.",
  "cta": "Plan your campaign",
  "signals": [
    "Catalogue and account review",
    "Product and budget priorities",
    "Campaign activation"
  ],
  "overviewHeading": "Good product information comes first.",
  "overview": "Price, imagery, availability and relevance all affect the shopping decision. We assess these foundations before building an advertising plan for the selected catalogue.",
  "fit": "For brands and sellers looking for a more structured Meesho Ads programme, with campaign access confirmed before activation.",
  "scopeIntro": "We define the deliverables around your Meesho Ads account, catalogue, stock priorities and commercial targets. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Catalogue and account review",
      "Meesho Ads planning starts with account access, product information and the eligibility of the catalogue you want to promote."
    ],
    [
      "Product and budget priorities",
      "Define the product groups, commercial objectives and budget boundaries for selection-led activity."
    ],
    [
      "Campaign activation",
      "Prepare the agreed assets and settings for available Meesho Ads options, with checks before spend begins."
    ],
    [
      "Performance review",
      "Use the campaign review to guide the next catalogue decision. Use the findings to decide what to improve, pause or test next."
    ]
  ],
  "tools": [
    {
      "name": "Meesho Ads",
      "logo": null,
      "role": "Catalogue promotion"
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
      "A manageable first advertising programme",
      "A seller could start with a focused product group and a defined review period before expanding activity."
    ],
    [
      "Catalogue prioritisation",
      "Choose products around a defined commercial objective. Build a manageable starting scope instead of promoting every product at once."
    ],
    [
      "Retail campaign reviews",
      "Make the product information useful and consistent. Connect campaign observations to practical merchandising decisions."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review Meesho Ads access, catalogue and business goals."
    ],
    [
      "Shape",
      "Select products and define clarity priorities."
    ],
    [
      "Create",
      "Prepare assets and launch the eligible campaign scope."
    ],
    [
      "Review & deliver",
      "Review learning signals, stock and budget decisions."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your Meesho Ads account, catalogue, stock priorities and commercial targets, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The meesho ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you help us decide which products to advertise?",
      "Yes. We review the available catalogue, stock, commercial priorities and campaign history to recommend a focused starting point. Final selection and spend are agreed with your team."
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
      "Share your Meesho Ads account, catalogue, stock priorities and commercial targets. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate meesho ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "creative-communication",
    "shopify-development",
    "google-ads"
  ],
  "heroVisual": {
    "initial": "M",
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

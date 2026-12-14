import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "blinkit-ads",
  "name": "Blinkit Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Blinkit Ads Services in Delhi NCR",
  "description": "Quick-commerce campaign planning that considers local availability, product relevance and the realities of your Blinkit catalogue. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Be relevant to the moment.",
  "accent": "Be ready for the order.",
  "intro": "Quick-commerce campaign planning that considers local availability, product relevance and the realities of your Blinkit catalogue.",
  "cta": "Plan your campaign",
  "signals": [
    "Catalogue and account review",
    "Product and budget priorities",
    "Campaign activation"
  ],
  "overviewHeading": "Local availability shapes the opportunity.",
  "overview": "Quick-commerce demand is tied to where products can actually be fulfilled. We plan around available catalogue information and commercial objectives before allocating campaign spend.",
  "fit": "For brands and sellers looking for a more structured Blinkit Ads programme, with campaign access confirmed before activation.",
  "scopeIntro": "We define the deliverables around your Blinkit Ads account, catalogue, stock priorities and commercial targets. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Catalogue and account review",
      "Blinkit Ads planning starts with account access, product information and the eligibility of the catalogue you want to promote."
    ],
    [
      "Product and budget priorities",
      "Define the product groups, commercial objectives and budget boundaries for availability-led activity."
    ],
    [
      "Campaign activation",
      "Prepare the agreed assets and settings for available Blinkit Ads options, with checks before spend begins."
    ],
    [
      "Performance review",
      "Review campaign delivery alongside operational availability. Use the findings to decide what to improve, pause or test next."
    ]
  ],
  "tools": [
    {
      "name": "Blinkit Ads",
      "logo": null,
      "role": "Local commerce campaigns"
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
      "Occasion-led product discovery",
      "A packaged-goods brand could plan visibility around an appropriate consumption occasion in eligible service areas."
    ],
    [
      "Catalogue prioritisation",
      "Check where the promoted product can be purchased. Build a manageable starting scope instead of promoting every product at once."
    ],
    [
      "Retail campaign reviews",
      "Connect the message to a relevant purchase occasion. Connect campaign observations to practical merchandising decisions."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review Blinkit Ads access, catalogue and business goals."
    ],
    [
      "Shape",
      "Select products and define occasion priorities."
    ],
    [
      "Create",
      "Prepare assets and launch the eligible campaign scope."
    ],
    [
      "Review & deliver",
      "Review action signals, stock and budget decisions."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your Blinkit Ads account, catalogue, stock priorities and commercial targets, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The blinkit ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can every brand advertise on Blinkit?",
      "Campaign access depends on the platform, account and commercial arrangements. We confirm eligibility and available options before proposing an activation."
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
      "Share your Blinkit Ads account, catalogue, stock priorities and commercial targets. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate blinkit ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "creative-communication",
    "shopify-development",
    "google-ads"
  ],
  "heroVisual": {
    "initial": "B",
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

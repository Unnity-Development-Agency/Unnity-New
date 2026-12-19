import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "amazon-ads",
  "name": "Amazon Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Amazon Ads Services in Delhi NCR",
  "description": "Amazon Ads management in Delhi NCR for sellers who need help with Sponsored Products, search terms, product targeting and ad spend.",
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
      "Product listing review",
      "Check titles, images, pricing and stock before sending shoppers to an Amazon product page.",
      "amazon"
    ],
    [
      "Search term targeting",
      "Group relevant shopper queries by product and separate branded searches from category searches.",
      "pandas"
    ],
    [
      "Product targeting",
      "Select comparable products and categories for eligible Sponsored Products campaigns.",
      "jupyter"
    ],
    [
      "Ad spend review",
      "Compare search term costs with attributed sales and product margins before adjusting bids.",
      "matplotlib"
    ],
    [
      "Negative targeting",
      "Review irrelevant queries and product placements and recommend exclusions where supported to reduce spend on poorly matched shoppers.",
      "python"
    ],
    [
      "Launch budgets",
      "Separate new listings from established sellers and set spending limits based on available stock, selling price and margin.",
      "googlesheets"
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
      "Which listings can sustain extra orders without running out of stock? We review your Amazon catalogue, stock cover and advertising goals to identify products ready for paid traffic."
    ],
    [
      "Shape",
      "Which product detail pages need better images or clearer buying information? We group priority products by shopping intent and identify detail pages that need work before launch."
    ],
    [
      "Create",
      "How much can each campaign spend and where will shoppers land? We prepare eligible Amazon ad placements, set campaign budgets and check the product destinations."
    ],
    [
      "Review & deliver",
      "Which products generated enough attributed sales to justify their ad spend? We compare attributed sales with ad spend and stock levels before recommending the next budget split."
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
      "Why might an advertised Amazon product stop receiving impressions?",
      "Check stock, listing eligibility and campaign status first. Sponsored Products depend on the advertised item being available. Raising bids will not fix an unavailable product."
    ],
    [
      "What advertising cost of sales can my product afford?",
      "Start with the money left from a sale after product cost, selling fees and fulfilment. Compare that margin with ad spend divided by attributed sales, allowing room for returns and your profit target."
    ],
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
      "Yes. Unnity Media is based in New Delhi and can coordinate amazon ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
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

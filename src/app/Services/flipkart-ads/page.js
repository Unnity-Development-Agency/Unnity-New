import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "flipkart-ads",
  "name": "Flipkart Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Flipkart Ads Services in Delhi NCR",
  "description": "Flipkart Ads management in Delhi NCR for sellers planning listing promotions, sale budgets and product-level performance reviews.",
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
      "Flipkart listing checks",
      "Review product titles, variants, prices and delivery availability for the listings you want to advertise.",
      "flipkart"
    ],
    [
      "Seller catalogue selection",
      "Group products by category, selling price and available stock to decide which listings to promote.",
      "pandas"
    ],
    [
      "Sale campaign budgets",
      "Set separate spending limits for sale days and regular trading days.",
      "trello"
    ],
    [
      "Listing performance",
      "Compare clicks and orders by listing to spot products that attract traffic but lose buyers.",
      "matplotlib"
    ],
    [
      "Offer review",
      "Compare advertised prices with planned discounts and seller costs to identify which products can support a sale campaign.",
      "googlesheets"
    ],
    [
      "Inventory planning",
      "Check available variants before a promotion and prepare alternative listings if popular products run low during the event.",
      "notion"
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
      "Which Flipkart listings have the stock and margins to advertise? We check Flipkart listings, available inventory and seller account access before choosing what to promote."
    ],
    [
      "Shape",
      "Where do competing products appear when shoppers browse your category? We shortlist products and placements around the categories where shoppers compare your offer."
    ],
    [
      "Create",
      "Which seller listings will receive paid traffic and at what budget? We prepare listing assets and launch eligible Flipkart campaigns within the approved budget."
    ],
    [
      "Review & deliver",
      "Are shoppers clicking the product and then leaving without ordering? We review product clicks, orders and availability to decide which listings need investment or revision."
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
      "Which Flipkart listings should I promote first?",
      "Shortlist products with dependable stock, clear variant photos and enough margin to cover advertising. Check delivery availability and the offer shoppers see before sending traffic."
    ],
    [
      "Why are Flipkart shoppers clicking without ordering?",
      "Open the exact advertised listing on a phone. Compare its price, images, size options and delivery estimate with competing listings, then check whether the issue affects one product or the whole campaign."
    ],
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
      "Yes. Unnity Media is based in New Delhi and can coordinate flipkart ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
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

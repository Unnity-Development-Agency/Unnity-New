import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "myntra-ads",
  "name": "Myntra Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Myntra Ads Services in Delhi NCR",
  "description": "Myntra Ads management in Delhi NCR for fashion brands planning collection launches around size availability, seasonal demand and returns.",
  "headline": "Put the collection",
  "accent": "in the right context.",
  "intro": "Fashion marketplace advertising that connects collection priorities, product presentation and seasonal discovery on Myntra.",
  "cta": "Plan your campaign",
  "signals": [
    "Catalogue and account review",
    "Product and budget priorities",
    "Campaign activation"
  ],
  "overviewHeading": "Style discovery starts with a considered catalogue.",
  "overview": "Collections need clear imagery, useful product information and a reason to be considered. We connect these foundations to a campaign plan shaped by your merchandising priorities.",
  "fit": "For brands and sellers looking for a more structured Myntra Ads programme, with campaign access confirmed before activation.",
  "scopeIntro": "We define the deliverables around your Myntra Ads account, catalogue, stock priorities and commercial targets. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Style selection",
      "Shortlist styles by season, collection and price range for your Myntra campaign.",
      "myntra"
    ],
    [
      "Size availability",
      "Check whether popular sizes and colours are in stock before promoting a style.",
      "pandas"
    ],
    [
      "Collection launches",
      "Coordinate product imagery, offer dates and budgets for new arrivals and seasonal sales.",
      "trello"
    ],
    [
      "Style performance",
      "Review orders alongside discounts and returns to decide which styles deserve more spend.",
      "matplotlib"
    ],
    [
      "Fashion imagery review",
      "Check cover images, colour accuracy and fit details so shoppers can compare styles before opening the product page.",
      "photoshop"
    ],
    [
      "Markdown planning",
      "Compare sale prices with expected returns and margins to decide which discounted styles can still support advertising.",
      "googlesheets"
    ]
  ],
  "tools": [
    {
      "name": "Myntra Ads",
      "logo": null,
      "role": "Fashion discovery"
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
      "A coordinated collection launch",
      "A fashion label could bring product imagery, catalogue readiness and promotional timing into one launch plan."
    ],
    [
      "Catalogue prioritisation",
      "Select products that represent the collection clearly. Build a manageable starting scope instead of promoting every product at once."
    ],
    [
      "Retail campaign reviews",
      "Align activity with the relevant seasonal merchandising plan. Connect campaign observations to practical merchandising decisions."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Which styles have enough sizes in stock for a seasonal promotion? We review your Myntra assortment against seasonal demand, sizes in stock and merchandising priorities."
    ],
    [
      "Shape",
      "Which collection fits the shopping occasion and price range? We select styles for promotion and agree how to present each collection to shoppers."
    ],
    [
      "Create",
      "Does the creative lead to the exact style shown in the ad? We prepare fashion catalogue assets and launch eligible placements for the selected styles."
    ],
    [
      "Review & deliver",
      "Which styles should stay in the campaign as sizes sell out? We review style-level interest, sales and size availability before planning the next campaign."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your Myntra Ads account, catalogue, stock priorities and commercial targets, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The myntra ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "How do I plan ads for a collection with uneven size availability?",
      "Rank styles by demand and size coverage. A bestseller with only one size left may be a poor use of budget until stock is replenished."
    ],
    [
      "How should I review a seasonal fashion campaign?",
      "Compare promoted styles over the same sale period and note discounts, returns and stockouts. Those details help distinguish creative performance from changes in price or availability."
    ],
    [
      "Do you produce fashion campaign assets?",
      "Creative development can be scoped alongside advertising. We agree the required photography, edits, formats and usage rights before production."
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
      "Share your Myntra Ads account, catalogue, stock priorities and commercial targets. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate myntra ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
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

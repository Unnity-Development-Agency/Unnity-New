import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "meesho-ads",
  "name": "Meesho Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "Meesho Ads Services in Delhi NCR",
  "description": "Meesho Ads management in Delhi NCR for sellers testing catalogues and tracking ad costs against margins, cancellations and returns.",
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
      "Catalogue selection",
      "Choose Meesho catalogues with clear product photos, complete details and available stock.",
      "meesho"
    ],
    [
      "Price and margin review",
      "Estimate how much you can spend per order after product costs and expected returns.",
      "googlesheets"
    ],
    [
      "Catalogue tests",
      "Set a test budget for each selected catalogue and compare shopper interest at similar price points.",
      "jupyter"
    ],
    [
      "Order quality review",
      "Compare advertised orders with cancellations and returns before increasing the daily budget.",
      "pandas"
    ],
    [
      "Product image checks",
      "Review the first image, variant photos and size details for mismatches that could lead to avoidable returns.",
      "photoshop"
    ],
    [
      "Daily spend planning",
      "Allocate a limited test budget across selected catalogues and agree when to pause spend or expand a successful test.",
      "matplotlib"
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
      "Can a shopper tell the size, variant and price from the listing? We review your Meesho catalogue to see whether photos, pricing and variants make each offer clear."
    ],
    [
      "Shape",
      "Which products leave enough margin to test paid promotion? We choose listings to promote and agree what a productive campaign would look like for your margins."
    ],
    [
      "Create",
      "How will you limit spend while testing a new product? We prepare product assets and activate eligible Meesho ads for the agreed listings."
    ],
    [
      "Review & deliver",
      "Which listings attracted buyers who went on to order? We compare product interest with orders to identify listings worth scaling or improving."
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
      "How can I set a test budget for low-price products?",
      "Calculate the amount left per delivered order after costs and expected returns. Choose a limited set of listings and a spend cap you can review against that amount."
    ],
    [
      "What should I improve before promoting a Meesho catalogue?",
      "Check the first image, measurements, material description and variant labels against the item a buyer receives. Fix repeated sources of confusion in customer feedback before buying more traffic."
    ],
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
      "Yes. Unnity Media is based in New Delhi and can coordinate meesho ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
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

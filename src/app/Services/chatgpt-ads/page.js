import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "chatgpt-ads",
  "name": "ChatGPT Ads",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "ChatGPT Ads Services in Delhi NCR",
  "description": "ChatGPT advertising readiness, campaign planning and measurement support for eligible accounts, grounded in your offer and the platform options available to you.",
  "headline": "Explore a new channel.",
  "accent": "Start with a clear brief.",
  "intro": "ChatGPT advertising readiness, campaign planning and measurement support for eligible accounts, grounded in your offer and the platform options available to you.",
  "cta": "Plan your campaign",
  "signals": [
    "Readiness and eligibility",
    "Offer and creative planning",
    "Test design"
  ],
  "overviewHeading": "A new placement still needs a useful proposition.",
  "overview": "We assess audience relevance, account eligibility, creative requirements and measurement before recommending a test. Advertising is separate from organic visibility in AI-generated answers.",
  "fit": "For businesses evaluating ChatGPT Ads as part of a wider media plan, with eligibility and available features checked before launch.",
  "scopeIntro": "We define the deliverables around your advertising markets, account eligibility, offer and measurement requirements. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Readiness and eligibility",
      "Review current account access, target markets and platform requirements before committing campaign resources.",
      "openai"
    ],
    [
      "Offer and creative planning",
      "Develop a clear message and destination that suit the customer need and available advertising formats.",
      "canva"
    ],
    [
      "Test design",
      "Define the budget, evaluation window and success measures for a controlled initial campaign.",
      "jupyter"
    ],
    [
      "Measurement and learning",
      "Review the available reporting alongside downstream enquiries or purchases, acknowledging attribution limits.",
      "googleanalytics"
    ],
    [
      "Landing page review",
      "Check that the destination explains the offer, answers likely buyer questions and provides a clear way to enquire.",
      "chrome"
    ],
    [
      "Launch approval checklist",
      "Document eligibility, creative restrictions and budget approval so the team knows what must be confirmed before any spend.",
      "notion"
    ]
  ],
  "tools": [
    {
      "name": "ChatGPT Ads",
      "logo": "openai",
      "role": "Eligible advertising accounts"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    },
    {
      "name": "Google Sheets",
      "logo": "googlesheets",
      "role": "Planning and reporting"
    }
  ],
  "solutionsHeading": "Give the campaign a clear role.",
  "solutions": [
    [
      "Channel evaluation",
      "Assess whether the available advertising opportunity fits your audience and commercial goals."
    ],
    [
      "Pilot campaigns",
      "Prepare an eligible, clearly scoped test with defined budget controls and review decisions."
    ],
    [
      "Cross-channel learning",
      "Compare the role of the channel with search and social without assuming equivalent attribution."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Can your business currently access a suitable ChatGPT advertising placement? We check current ChatGPT advertising availability and whether your account can access a suitable placement."
    ],
    [
      "Shape",
      "Which buyer question makes your offer relevant in context? We review the offer and landing page against the questions a potential buyer might ask."
    ],
    [
      "Create",
      "What can you test with the placements available to your account? Where access is available, we prepare an approved pilot with a defined budget and measurement plan."
    ],
    [
      "Review & deliver",
      "Is there enough evidence to justify a second pilot? We document the results and recommend whether to continue testing based on the evidence available."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your advertising markets, account eligibility, offer and measurement requirements, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The chatgpt ads brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "What should I verify before budgeting for a ChatGPT ads pilot?",
      "Confirm advertiser access, supported market, billing and available reporting directly in the account or official programme materials. Set the pilot budget only after you know what placement you can buy."
    ],
    [
      "How would we judge whether a pilot is worth continuing?",
      "Choose one observable outcome, such as qualified enquiries from a dedicated destination. Record the baseline and spend cap in advance, and identify any attribution gaps when reviewing results."
    ],
    [
      "Will advertising make ChatGPT recommend our brand in its answers?",
      "No. Paid placements are separate from ChatGPT’s responses. Advertising does not buy influence over the model’s answers or organic recommendations."
    ],
    [
      "Is campaign access available to every business?",
      "Availability depends on the advertiser, market and current platform offering. We verify those conditions before quoting activation work; readiness planning does not imply guaranteed access."
    ],
    [
      "What do you need to estimate the project?",
      "Share your advertising markets, account eligibility, offer and measurement requirements. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate chatgpt ads projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "google-ads",
    "content-marketing",
    "ai-powered-website-development"
  ],
  "heroVisual": {
    "initial": "C",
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

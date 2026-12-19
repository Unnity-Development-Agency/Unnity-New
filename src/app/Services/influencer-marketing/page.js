import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "influencer-marketing",
  "name": "Influencer Marketing",
  "category": "Social",
  "parent": null,
  "seoTitle": "Influencer Marketing Services in Delhi NCR",
  "description": "Creator research, campaign briefs and collaboration management that connect your brand with relevant voices and clearly defined deliverables.",
  "headline": "The right creator.",
  "accent": "A more credible connection.",
  "intro": "Creator research, campaign briefs and collaboration management that connect your brand with relevant voices and clearly defined deliverables.",
  "cta": "Plan your content",
  "signals": [
    "Creator discovery",
    "Campaign and brief development",
    "Collaboration coordination"
  ],
  "overviewHeading": "Audience fit matters more than a large number.",
  "overview": "A creator partnership works best when the audience, content style and product fit align. We assess those relationships and set clear expectations before production begins.",
  "fit": "For brands introducing products, explaining use cases or building awareness through relevant creator communities.",
  "scopeIntro": "We define the deliverables around your product, audience, creator budget, deliverables and intended usage. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Creator discovery",
      "Research audience relevance, content quality and brand fit against the campaign brief.",
      "instagram"
    ],
    [
      "Campaign and brief development",
      "Define the proposition, creative boundaries, deliverables and required disclosures.",
      "notion"
    ],
    [
      "Collaboration coordination",
      "Organise outreach, product logistics, review stages and publication requirements.",
      "whatsapp"
    ],
    [
      "Rights and reporting",
      "Agree usage permissions and review available campaign evidence without overstating attribution.",
      "googlesheets"
    ],
    [
      "Product seeding",
      "Coordinate product selection, dispatch dates and creator confirmations so samples arrive before the agreed filming window.",
      "trello"
    ],
    [
      "Creator attribution",
      "Assign trackable links or offer codes and compare visits, enquiries and orders across participating creators.",
      "googleanalytics"
    ]
  ],
  "tools": [
    {
      "name": "Instagram",
      "logo": "instagram",
      "role": "Social content"
    },
    {
      "name": "YouTube",
      "logo": "youtube",
      "role": "Video distribution"
    },
    {
      "name": "Google Sheets",
      "logo": "googlesheets",
      "role": "Planning and reporting"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "Product seeding",
      "A considered gifting or collaboration plan with realistic expectations and clear outreach."
    ],
    [
      "Creator-led launches",
      "Coordinated creator stories that explain a product in relevant everyday contexts."
    ],
    [
      "Content partnerships",
      "A scoped collaboration that can include licensed assets for agreed brand channels."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Whose buying decision should the creator collaboration influence? We define the audience, collaboration budget and action you want creator content to inspire."
    ],
    [
      "Shape",
      "Does the creator reach the right audience for your product and budget? We shortlist creators by audience fit and agree deliverables, usage terms and approval dates."
    ],
    [
      "Create",
      "When will your team see the content before it goes live? We coordinate creator briefs, content reviews and the publishing schedule."
    ],
    [
      "Review & deliver",
      "Did you receive the agreed posts and reporting from each creator? We check contracted deliverables and review available audience response with your team."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your product, audience, creator budget, deliverables and intended usage, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The influencer marketing brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "How can I check whether a creator reaches buyers in my market?",
      "Ask for recent audience geography, typical content views and examples of relevant collaborations. Read comments on comparable posts to see if the audience asks genuine product questions."
    ],
    [
      "What should the brief settle before the creator films?",
      "Agree on the message, deliverables, approval date, disclosure, usage period and who can request changes. Specify paid reuse and extra versions separately so the creator can price them."
    ],
    [
      "Are creator fees included in the agency fee?",
      "Creator fees, product logistics, usage rights and agency coordination are identified separately in the proposal. Costs depend on the creator and agreed deliverables."
    ],
    [
      "Can we use creator content in paid ads?",
      "Only where the required permissions and usage terms have been agreed. Duration, channels, territory and any paid-media permissions should be documented before use."
    ],
    [
      "What do you need to estimate the project?",
      "Share your product, audience, creator budget, deliverables and intended usage. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate influencer marketing projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "ugc-video",
    "social-media-marketing",
    "meta-ads"
  ],
  "heroVisual": {
    "initial": "I",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-production.webp",
    "primaryAlt": "Video editor working in a production studio",
    "secondary": "/images/services/process-design.webp",
    "secondaryAlt": "Designer working on a digital tablet"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "social-performance-combo",
  "name": "Social + Performance Combo",
  "category": "Social",
  "parent": null,
  "seoTitle": "Social + Performance Combo Services in Delhi NCR",
  "description": "A coordinated programme that brings social content, paid campaigns and creative learning into the same planning and review process.",
  "headline": "One creative direction.",
  "accent": "Organic and paid, connected.",
  "intro": "A coordinated programme that brings social content, paid campaigns and creative learning into the same planning and review process.",
  "cta": "Plan your content",
  "signals": [
    "Integrated planning",
    "Shared creative development",
    "Campaign and publishing coordination"
  ],
  "overviewHeading": "Stop treating content and campaigns as separate worlds.",
  "overview": "Organic conversations reveal questions and interests. Paid campaigns can test specific offers and messages. We connect the two without assuming that the same asset should run everywhere unchanged.",
  "fit": "For brands that need a coordinated content and acquisition programme with clear ownership across both workstreams.",
  "scopeIntro": "We define the deliverables around your organic channels, paid accounts, content process and commercial priorities. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Integrated planning",
      "Define the role of organic content and paid media against the same business priorities.",
      "trello"
    ],
    [
      "Shared creative development",
      "Develop core ideas with distinct adaptations for social publishing and paid placements.",
      "canva"
    ],
    [
      "Campaign and publishing coordination",
      "Align calendars, approvals and offer changes so each channel reflects the current plan.",
      "meta"
    ],
    [
      "Combined learning",
      "Review community response, campaign signals and lead quality without merging incompatible metrics.",
      "googleanalytics"
    ],
    [
      "Organic creative testing",
      "Identify posts that prompt useful comments or saves and adapt the strongest ideas into paid creative variations.",
      "instagram"
    ],
    [
      "Lead quality feedback",
      "Compare campaign enquiries with sales feedback and use common objections to plan the next posts and ads.",
      "hubspot"
    ]
  ],
  "tools": [
    {
      "name": "Meta",
      "logo": "meta",
      "role": "Social advertising"
    },
    {
      "name": "Instagram",
      "logo": "instagram",
      "role": "Social content"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    },
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "Launch programmes",
      "Coordinate organic storytelling and paid activation around a new product or offer."
    ],
    [
      "Creative learning cycles",
      "Use audience questions and campaign tests to inform the next content brief."
    ],
    [
      "Full-funnel communication",
      "Connect discovery content, consideration assets and action-focused campaigns."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Which organic posts already attract the audience you want to reach with ads? We review organic content and paid campaigns together to see which messages already draw a response."
    ],
    [
      "Shape",
      "What should paid promotion achieve beyond organic distribution? We build a shared creative brief with separate objectives for social publishing and paid acquisition."
    ],
    [
      "Create",
      "How will post approvals fit the paid campaign launch date? We coordinate the publishing calendar, ad variants and campaign launch dates."
    ],
    [
      "Review & deliver",
      "Which messages earned both engagement and qualified responses? We compare organic engagement with paid results before deciding which ideas to repeat."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your organic channels, paid accounts, content process and commercial priorities, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The social + performance combo brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Which organic posts are worth adapting into ads?",
      "Look for posts that prompted product questions, saves or enquiries from likely buyers. Give the paid version a specific offer, destination and action so you can evaluate its commercial result."
    ],
    [
      "How do we avoid counting the same sale twice?",
      "Use consistent campaign tags and reconcile reported purchases against order records. Keep platform-attributed conversions separate from the total number of completed orders."
    ],
    [
      "Is the same content used for organic posts and advertisements?",
      "Sometimes a shared idea works, but the opening, format, offer and call to action often need different treatments. We plan those adaptations rather than simply boosting every post."
    ],
    [
      "How are budgets and deliverables separated?",
      "The scope identifies organic production and publishing, paid-media management, creative variations and platform spend. This keeps the responsibilities and costs visible."
    ],
    [
      "What do you need to estimate the project?",
      "Share your organic channels, paid accounts, content process and commercial priorities. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate social + performance combo projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "social-media-marketing",
    "meta-ads",
    "ugc-video"
  ],
  "heroVisual": {
    "initial": "S",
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

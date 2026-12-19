import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "brand-consultation",
  "name": "Brand Consultation",
  "category": "Strategy & Brand",
  "parent": null,
  "seoTitle": "Brand Consultation Services in Delhi NCR",
  "description": "Brand strategy workshops and practical recommendations that clarify who you serve, what makes your offer relevant and how to communicate it.",
  "headline": "Find your position.",
  "accent": "Give your brand direction.",
  "intro": "Brand strategy workshops and practical recommendations that clarify who you serve, what makes your offer relevant and how to communicate it.",
  "cta": "Discuss your project",
  "signals": [
    "Brand discovery",
    "Audience and category mapping",
    "Positioning and messaging"
  ],
  "overviewHeading": "Before the identity, define the idea.",
  "overview": "Design and campaigns become easier to judge when the positioning is clear. We examine your audience, category and business priorities to give the brand a useful decision framework.",
  "fit": "For new ventures, evolving businesses and teams preparing to reposition or enter a new market.",
  "scopeIntro": "We define the deliverables around your business goals, current positioning, audience and existing research. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Brand discovery",
      "Review business goals, customer perceptions, product strengths and the story your team currently tells.",
      "notion"
    ],
    [
      "Audience and category mapping",
      "Understand the alternatives customers consider and the needs your proposition can credibly address.",
      "google"
    ],
    [
      "Positioning and messaging",
      "Define the value proposition, reasons to believe, message hierarchy and tone principles.",
      "canva"
    ],
    [
      "Activation roadmap",
      "Translate strategy into priorities for identity, content, customer experience and campaign development.",
      "trello"
    ],
    [
      "Positioning workshops",
      "Compare potential brand promises against customer needs and available evidence, then agree which promise the team can support.",
      "figma"
    ],
    [
      "Sales messaging toolkit",
      "Turn positioning into a short pitch, answers to common objections and examples your sales team can use in meetings.",
      "hubspot"
    ]
  ],
  "tools": [
    {
      "name": "Figma",
      "logo": "figma",
      "role": "Design and prototyping"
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
      "Launch positioning",
      "Establish the audience and proposition before committing to a name, identity or campaign."
    ],
    [
      "Brand alignment",
      "Give sales, marketing and leadership a common language for describing the business."
    ],
    [
      "Repositioning",
      "Reconsider a brand’s story when the offer, market or customer expectations have changed."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Why would customers choose your brand over the closest alternative? We review customer research and discuss where your brand fits in the buying decision."
    ],
    [
      "Shape",
      "Which point of difference can your business credibly demonstrate? We compare audience needs with competitor positioning to identify a credible point of difference."
    ],
    [
      "Create",
      "Would a customer recognise the promised benefit in the actual product? We draft positioning options and test each against your offer and supporting evidence."
    ],
    [
      "Review & deliver",
      "Where should the new positioning appear first? We document the chosen position and identify which customer touchpoints should change first."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your business goals, current positioning, audience and existing research, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The brand consultation brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Should we reposition our brand before commissioning a redesign?",
      "Consider positioning first if customers struggle to explain who the offer is for or why it costs more. If the proposition is clear and the visuals are inconsistent, identity design may be the more focused brief."
    ],
    [
      "What evidence helps a positioning workshop?",
      "Bring recent sales objections, customer language, competitor alternatives and examples of repeat purchases. These give the team something concrete against which to test a proposed brand promise."
    ],
    [
      "Is logo design included in brand consultation?",
      "Consultation establishes the strategy. Logo and visual identity work can follow as a separate or combined scope, with the strategy guiding the creative decisions."
    ],
    [
      "Can you help an existing brand reposition?",
      "Yes. We first identify the strengths worth preserving, the perception you want to change and the implications for customers, content and visual identity."
    ],
    [
      "What do you need to estimate the project?",
      "Share your business goals, current positioning, audience and existing research. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate brand consultation projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "brand-identity-design",
    "creative-communication",
    "website-development"
  ],
  "heroVisual": {
    "initial": "B",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-design.webp",
    "primaryAlt": "Designer working on a digital tablet",
    "secondary": "/images/services/process-strategy.webp",
    "secondaryAlt": "Business team reviewing graphics around a meeting table"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

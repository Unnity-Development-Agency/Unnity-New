import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "content-marketing",
  "name": "Content Marketing",
  "category": "Strategy & Brand",
  "parent": null,
  "seoTitle": "Content Marketing Services in Delhi NCR",
  "description": "Editorial strategy, useful articles and channel-ready content that answer customer questions and support the journey from discovery to enquiry.",
  "headline": "Content with substance.",
  "accent": "A reason to return.",
  "intro": "Editorial strategy, useful articles and channel-ready content that answer customer questions and support the journey from discovery to enquiry.",
  "cta": "Discuss your project",
  "signals": [
    "Audience and topic research",
    "Editorial planning",
    "Content creation"
  ],
  "overviewHeading": "Publish with a purpose.",
  "overview": "A busy content calendar is not a strategy. We map audience questions to the moments that matter, then plan content with a defined role in discovery, evaluation or retention.",
  "fit": "For businesses with valuable expertise that needs a clearer editorial direction and a dependable publishing workflow.",
  "scopeIntro": "We define the deliverables around your audience, subject-matter sources, existing content and publishing goals. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Audience and topic research",
      "Identify recurring questions, knowledge gaps and search intent using your customer conversations and existing content.",
      "googlesearchconsole"
    ],
    [
      "Editorial planning",
      "Define themes, formats, briefs, subject-matter reviewers and a realistic publishing cadence.",
      "trello"
    ],
    [
      "Content creation",
      "Write and shape articles, guides, website copy and social adaptations around usefulness and brand voice.",
      "wordpress"
    ],
    [
      "Distribution and review",
      "Connect each piece to internal links, relevant channels and meaningful engagement or enquiry signals.",
      "linkedin"
    ],
    [
      "Existing content refresh",
      "Identify outdated articles, merge overlapping topics and update examples and internal links so readers can find the next useful page.",
      "googleanalytics"
    ],
    [
      "Email newsletters",
      "Turn articles and customer questions into a newsletter with a subject line, short introduction and a clear next step.",
      "hubspot"
    ]
  ],
  "tools": [
    {
      "name": "Search Console",
      "logo": "googlesearchconsole",
      "role": "Search diagnostics"
    },
    {
      "name": "Google Analytics",
      "logo": "googleanalytics",
      "role": "Journey measurement"
    },
    {
      "name": "WordPress",
      "logo": "wordpress",
      "role": "Content management"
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
      "Expertise libraries",
      "Guides and articles that make complex topics understandable for prospective customers."
    ],
    [
      "Product education",
      "Explain use cases, comparisons and buying considerations so customers can make informed decisions."
    ],
    [
      "Content refreshes",
      "Consolidate overlapping pages and update useful material before commissioning more of the same."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "What do prospective customers search for before contacting your team? We compare your existing content with the questions buyers ask before choosing a product or service."
    ],
    [
      "Shape",
      "Which questions belong together on one page? We group related search queries and write editorial briefs around the answers your audience needs."
    ],
    [
      "Create",
      "What examples or evidence can your team provide for each claim? We draft each piece with clear headings, verify factual claims and review examples with your team."
    ],
    [
      "Review & deliver",
      "Which published answers need updating as customer questions change? We publish the approved content and use search and engagement data to identify the next update."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your audience, subject-matter sources, existing content and publishing goals, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The content marketing brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "How do we find topics our customers actually care about?",
      "Start with sales calls, support tickets, site search and Search Console queries. Group questions by the decision behind them and identify where an existing page already answers part of the question."
    ],
    [
      "Should we update an old article or publish a new one?",
      "Update the existing page when the audience and question are the same. Use a new page when the reader needs a different outcome, such as choosing a supplier rather than learning how a product works."
    ],
    [
      "Do you write for technical or specialist businesses?",
      "We can build content around interviews, source material and review by your subject-matter experts. Specialist claims should be validated by the appropriate reviewer before publication."
    ],
    [
      "Does content marketing include SEO?",
      "Search intent, headings and internal links can be included. Technical fixes, backlink work and a wider SEO programme are separate scopes that can be connected to the editorial plan."
    ],
    [
      "What do you need to estimate the project?",
      "Share your audience, subject-matter sources, existing content and publishing goals. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate content marketing projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "seo-optimization",
    "social-media-marketing",
    "creative-communication"
  ],
  "heroVisual": {
    "initial": "C",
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

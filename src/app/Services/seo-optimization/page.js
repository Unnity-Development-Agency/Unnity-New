import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "seo-optimization",
  "name": "SEO Optimization",
  "category": "Performance Marketing",
  "parent": null,
  "seoTitle": "SEO Optimization Services in Delhi NCR",
  "description": "Technical SEO, content structure and search-focused improvements that help the right people discover and understand your business. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Be easier to find.",
  "accent": "Be more useful when found.",
  "intro": "Technical SEO, content structure and search-focused improvements that help the right people discover and understand your business.",
  "cta": "Plan your campaign",
  "signals": [
    "Technical SEO",
    "On-page optimisation",
    "Content and local search"
  ],
  "overviewHeading": "Build search visibility on a sound foundation.",
  "overview": "Search performance depends on more than a list of keywords. We examine crawlability, page purpose, content depth and the journey after the click to prioritise improvements with a clear rationale.",
  "fit": "For business websites, ecommerce catalogues and teams that need a practical search improvement roadmap.",
  "scopeIntro": "We define the deliverables around your website, priority services or products, search data and target audiences. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Technical SEO",
      "Review indexing signals, canonical URLs, page structure, redirects and performance issues that affect discovery."
    ],
    [
      "On-page optimisation",
      "Align titles, headings, content and internal links with the purpose and search intent of each page."
    ],
    [
      "Content and local search",
      "Plan useful topic coverage and accurate business information for relevant locations and customer questions."
    ],
    [
      "Measurement and iteration",
      "Review search visibility and landing-page outcomes to prioritise the next set of improvements."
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
      "name": "Google",
      "logo": "google",
      "role": "Search ecosystem"
    },
    {
      "name": "WordPress",
      "logo": "wordpress",
      "role": "Content management"
    }
  ],
  "solutionsHeading": "Give the campaign a clear role.",
  "solutions": [
    [
      "Local service discovery",
      "Clarify service and location relevance without creating repetitive or misleading location pages."
    ],
    [
      "Ecommerce search structure",
      "Improve category relationships, product information and internal navigation across a catalogue."
    ],
    [
      "Migration and content audits",
      "Identify important URLs, overlapping content and technical risks before a redesign or platform move."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Audit technical foundations and search performance."
    ],
    [
      "Shape",
      "Prioritise fixes and content opportunities."
    ],
    [
      "Create",
      "Implement agreed page and structural improvements."
    ],
    [
      "Review & deliver",
      "Review search data and update the roadmap."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your website, priority services or products, search data and target audiences, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The seo optimization brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Can you guarantee first-page rankings?",
      "No. Search engines determine rankings, and outcomes depend on competition, content, authority and technical factors. We define the work and report the evidence without promising positions."
    ],
    [
      "Do you work on local, ecommerce and B2B SEO?",
      "Yes, the programme is shaped around the site and buying journey. Local relevance, catalogue depth and longer B2B research cycles require different content and structure priorities."
    ],
    [
      "Does SEO guarantee inclusion in AI answers?",
      "No. Clear, useful and accessible content can support discovery, but inclusion or citation in an AI-generated answer is controlled by the relevant system and cannot be guaranteed."
    ],
    [
      "What do you need to estimate the project?",
      "Share your website, priority services or products, search data and target audiences. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate seo optimization projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "content-marketing",
    "website-development",
    "google-ads"
  ],
  "heroVisual": {
    "initial": "S",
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

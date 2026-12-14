import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "social-media-marketing",
  "name": "Social Media Marketing",
  "category": "Social",
  "parent": null,
  "seoTitle": "Social Media Marketing Services in Delhi NCR",
  "description": "Social strategy, content creation and community planning that make your brand’s presence useful, recognisable and connected to business goals. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Give people a reason",
  "accent": "to keep coming back.",
  "intro": "Social strategy, content creation and community planning that make your brand’s presence useful, recognisable and connected to business goals.",
  "cta": "Plan your content",
  "signals": [
    "Channel strategy",
    "Content planning and creation",
    "Community guidance"
  ],
  "overviewHeading": "Build relevance beyond the calendar.",
  "overview": "Publishing regularly matters, but so does having something worth saying. We connect audience needs, brand themes and channel behaviour into a content programme with a clear purpose.",
  "fit": "For businesses seeking a more consistent social presence and a workable process for content approvals and community response.",
  "scopeIntro": "We define the deliverables around your channels, audience, content resources and approval workflow. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Channel strategy",
      "Define the role of each selected platform and the audience behaviours the content should support."
    ],
    [
      "Content planning and creation",
      "Develop themes, posts, short-form ideas and practical production briefs around the brand’s priorities."
    ],
    [
      "Community guidance",
      "Agree response principles, escalation routes and the boundaries of day-to-day moderation."
    ],
    [
      "Reporting and refinement",
      "Review useful engagement, audience questions and enquiries to shape the next editorial cycle."
    ]
  ],
  "tools": [
    {
      "name": "Instagram",
      "logo": "instagram",
      "role": "Social content"
    },
    {
      "name": "Meta",
      "logo": "meta",
      "role": "Social advertising"
    },
    {
      "name": "YouTube",
      "logo": "youtube",
      "role": "Video distribution"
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
      "Brand presence",
      "A consistent visual and editorial system for the platforms your audience uses."
    ],
    [
      "Launch communication",
      "A planned sequence of announcements, explanations and follow-up content around a new offer."
    ],
    [
      "Community programmes",
      "Content and response workflows that make audience participation part of the brand experience."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Review channels, audience and current content."
    ],
    [
      "Shape",
      "Agree themes, formats and approval responsibilities."
    ],
    [
      "Create",
      "Produce and publish the planned content cycle."
    ],
    [
      "Review & deliver",
      "Review response and adjust the next cycle."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your channels, audience, content resources and approval workflow, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The social media marketing brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Does social media management include paid advertising?",
      "Organic content and paid media are different workstreams. They can be combined, but the proposal should specify production, publishing, community work and advertising management separately."
    ],
    [
      "How many posts will you create?",
      "The cadence depends on the channels, content complexity and available source material. We agree deliverable counts and review rounds before work begins."
    ],
    [
      "What do you need to estimate the project?",
      "Share your channels, audience, content resources and approval workflow. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate social media marketing projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "social-performance-combo",
    "content-marketing",
    "influencer-marketing"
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

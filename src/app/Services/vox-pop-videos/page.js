import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "vox-pop-videos",
  "name": "Vox Pop Videos",
  "category": "Social",
  "parent": null,
  "seoTitle": "Vox Pop Videos Services in Delhi NCR",
  "description": "Interview-led street and event videos that capture relevant public perspectives with a clear editorial direction, consent and thoughtful editing. Serving Delhi NCR with a clearly scoped project approach.",
  "headline": "Real questions.",
  "accent": "Different perspectives.",
  "intro": "Interview-led street and event videos that capture relevant public perspectives with a clear editorial direction, consent and thoughtful editing.",
  "cta": "Plan your content",
  "signals": [
    "Editorial concept",
    "Location and shoot planning",
    "Interview production"
  ],
  "overviewHeading": "Let the question do the work.",
  "overview": "A good vox pop begins with a question people can answer naturally. We plan the subject, location and interview approach so the finished piece has a coherent story without misrepresenting the responses.",
  "fit": "For brand activations, events and campaigns that benefit from a range of human perspectives.",
  "scopeIntro": "We define the deliverables around your topic, location, intended participants and publication channels. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Editorial concept",
      "Choose a relevant topic and question structure that encourages clear, natural answers."
    ],
    [
      "Location and shoot planning",
      "Define practical filming locations, crew requirements and the permissions needed for production."
    ],
    [
      "Interview production",
      "Capture usable sound and footage while explaining the intended use to participants."
    ],
    [
      "Story-led editing",
      "Build a concise sequence with accurate context, captions and channel-ready formats."
    ]
  ],
  "tools": [
    {
      "name": "DaVinci Resolve",
      "logo": "davinciresolve",
      "role": "Editing and colour"
    },
    {
      "name": "YouTube",
      "logo": "youtube",
      "role": "Video distribution"
    },
    {
      "name": "Instagram",
      "logo": "instagram",
      "role": "Social content"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "Event perspectives",
      "Capture a selection of attendee responses around a clearly defined event theme."
    ],
    [
      "Public opinion formats",
      "Explore everyday views on a relevant subject without implying statistical research."
    ],
    [
      "Brand activation stories",
      "Document participation and reactions as part of a broader campaign narrative."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Define the topic, audience and editorial boundaries."
    ],
    [
      "Shape",
      "Plan locations, permissions and interview logistics."
    ],
    [
      "Create",
      "Record conversations and supporting footage."
    ],
    [
      "Review & deliver",
      "Edit, caption and review participant context."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your topic, location, intended participants and publication channels, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The vox pop videos brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "Are vox pop responses representative market research?",
      "No. A short edited sample illustrates selected perspectives; it should not be presented as a statistically representative survey."
    ],
    [
      "How do you handle permission to use interviews?",
      "The production plan includes an appropriate participant consent and usage process. Location permissions and any additional requirements are established before the shoot."
    ],
    [
      "What do you need to estimate the project?",
      "Share your topic, location, intended participants and publication channels. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate vox pop videos projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Review arrangements are agreed around the project; we do not imply offices in every city."
    ]
  ],
  "related": [
    "video-production",
    "social-media-marketing",
    "brand-generated-content"
  ],
  "heroVisual": {
    "initial": "V",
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

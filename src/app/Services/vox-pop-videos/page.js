import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "vox-pop-videos",
  "name": "Vox Pop Videos",
  "category": "Social",
  "parent": null,
  "seoTitle": "Vox Pop Videos Services in Delhi NCR",
  "description": "Interview-led street and event videos that capture relevant public perspectives with a clear editorial direction, consent and thoughtful editing.",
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
      "Choose a relevant topic and question structure that encourages clear, natural answers.",
      "notion"
    ],
    [
      "Location and shoot planning",
      "Define practical filming locations, crew requirements and the permissions needed for production.",
      "google"
    ],
    [
      "Interview production",
      "Capture usable sound and footage while explaining the intended use to participants.",
      "instagram"
    ],
    [
      "Story-led editing",
      "Build a concise sequence with accurate context, captions and channel-ready formats.",
      "davinciresolve"
    ],
    [
      "Participant permissions",
      "Explain the intended use of each interview and organise consent records alongside the footage selected for publication.",
      "googlesheets"
    ],
    [
      "Interview subtitles",
      "Transcribe selected answers, check names and translations and time subtitles to preserve the speaker’s meaning.",
      "premierepro"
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
      "Whose opinions will help answer the interview question credibly? We define the interview topic and decide whose perspectives the vox pop should capture."
    ],
    [
      "Shape",
      "Where can you reach those people and obtain permission to film? We prepare open questions, location plans and participant permissions."
    ],
    [
      "Create",
      "Are participants answering an open question in their own words? We record interviews and supporting footage while preserving the context of each answer."
    ],
    [
      "Review & deliver",
      "Does each edited answer preserve what the participant meant? We edit and caption the strongest responses, checking each cut against what the participant said."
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
      "What makes a good street-interview question?",
      "Ask one short, open question that a participant can answer from experience. Avoid putting the desired opinion into the question and keep follow-ups consistent across interviews."
    ],
    [
      "Can interviews in Hindi and English be edited into one film?",
      "Yes, when the brief includes language selection, transcription and subtitle review. Have a fluent reviewer check the meaning of each chosen excerpt before the final cut."
    ],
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
      "Yes. Unnity Media is based in New Delhi and can coordinate vox pop videos projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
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

import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "video-production",
  "name": "Video Production",
  "category": "Social",
  "parent": null,
  "seoTitle": "Video Production Services in Delhi NCR",
  "description": "Brand films, product explainers and social videos shaped through scripting, production planning, editing, sound and delivery.",
  "headline": "A clear story.",
  "accent": "Carefully produced.",
  "intro": "Brand films, product explainers and social videos shaped through scripting, production planning, editing, sound and delivery.",
  "cta": "Plan your content",
  "signals": [
    "Concept and scripting",
    "Production planning",
    "Editing and finishing"
  ],
  "overviewHeading": "Give every frame a job to do.",
  "overview": "A useful film begins with the audience and the message. We plan the story and production around what needs to be understood, then create the right versions for where it will be watched.",
  "fit": "For product launches, brand introductions, interviews and campaigns that need a coherent film production process.",
  "scopeIntro": "We define the deliverables around your film objective, audience, source assets, production access and distribution plan. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Concept and scripting",
      "Develop the story, message hierarchy and script with a clear audience and purpose.",
      "notion"
    ],
    [
      "Production planning",
      "Agree the filming approach, locations, people, shot requirements and practical schedule.",
      "trello"
    ],
    [
      "Editing and finishing",
      "Shape the footage through edit, sound, captions and colour to create a coherent finished piece.",
      "davinciresolve"
    ],
    [
      "Platform delivery",
      "Prepare the agreed aspect ratios, durations and file specifications for publication.",
      "youtube"
    ],
    [
      "Location sound recording",
      "Plan microphone placement, record dialogue and capture room tone so interviews stay clear through the final edit.",
      "premierepro"
    ],
    [
      "Shot lists and storyboards",
      "Map scenes, camera angles and product details before filming so the crew captures every required shot.",
      "photoshop"
    ]
  ],
  "tools": [
    {
      "name": "DaVinci Resolve",
      "logo": "davinciresolve",
      "role": "Editing and colour"
    },
    {
      "name": "Blender",
      "logo": "blender",
      "role": "3D asset production"
    },
    {
      "name": "YouTube",
      "logo": "youtube",
      "role": "Video distribution"
    }
  ],
  "solutionsHeading": "Ideas with a place in the real world.",
  "solutions": [
    [
      "Brand films",
      "Introduce a business through its proposition, people and point of view."
    ],
    [
      "Product explainers",
      "Demonstrate an offer clearly through the right mix of footage, graphics and voice."
    ],
    [
      "Interview-led stories",
      "Build a film around thoughtful questions, strong sound and an intelligible narrative."
    ]
  ],
  "processHeading": "From the first conversation to the next decision.",
  "process": [
    [
      "Understand",
      "Where will people watch your video and what should they remember? We agree who the film needs to reach, what they should remember and where they will watch it."
    ],
    [
      "Shape",
      "Which shoot days, locations and edits are included in the production plan? We turn the message into a script, shot list and production schedule for approval."
    ],
    [
      "Create",
      "Does the first cut tell the story clearly before finishing work starts? We shoot the planned footage and assemble a first cut so your team can review the story."
    ],
    [
      "Review & deliver",
      "Which aspect ratios and captioned versions do your channels need? We refine sound and colour, check captions and export the film for each agreed channel."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your film objective, audience, source assets, production access and distribution plan, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The video production brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "What changes the cost of a brand video shoot?",
      "Shoot days, locations, crew, talent, sound and post-production affect the estimate. Share the script or idea, launch date and list of final versions so suppliers quote against the same scope."
    ],
    [
      "When should we request vertical cuts and subtitles?",
      "Specify them before storyboarding. Planning shot composition, text placement and speaking pace early makes it easier to produce a readable vertical edit from the same shoot."
    ],
    [
      "Do you handle scripting and post-production?",
      "These can be included as part of the full production scope or as separate workstreams. We agree the production responsibilities, review rounds and final formats before starting."
    ],
    [
      "Can you produce a film without a physical shoot?",
      "Depending on the concept, a film may use existing footage, motion graphics, 3D or AI-assisted production. We assess the appropriate method and any asset permissions first."
    ],
    [
      "What do you need to estimate the project?",
      "Share your film objective, audience, source assets, production access and distribution plan. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate video production projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "ai-generated-videos",
    "ugc-video",
    "vox-pop-videos"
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

import ServiceLayout from "../../components/services/ServiceLayout";
import { serviceMetadata } from "../../components/services/service-seo";

const service = {
  "slug": "threejs-development",
  "name": "Three.js 3D Development",
  "category": "Web & Apps",
  "parent": "Website Development",
  "seoTitle": "Three.js 3D Development Services in Delhi NCR",
  "description": "Interactive 3D websites and product demonstrations built with Three.js, with purposeful motion, usable controls and practical performance limits.",
  "headline": "Bring the product",
  "accent": "into the experience.",
  "intro": "Interactive 3D websites and product demonstrations built with Three.js, with purposeful motion, usable controls and practical performance limits.",
  "cta": "Plan your build",
  "signals": [
    "Experience and scene planning",
    "Model and material integration",
    "Interactive product behaviour"
  ],
  "overviewHeading": "Depth should explain something.",
  "overview": "A 3D scene earns its place when it helps someone inspect, understand or choose. We plan the interaction around that purpose, then balance visual quality with loading, rendering and fallback behaviour.",
  "fit": "For product exploration, configurators and brand experiences where spatial interaction adds real value.",
  "scopeIntro": "We define the deliverables around your 3D assets, product options, interaction goals and target devices. The proposal makes responsibilities, review stages and dependencies clear.",
  "capabilities": [
    [
      "Experience and scene planning",
      "Define the object, camera, controls and the user decision the scene should support.",
      "figma"
    ],
    [
      "Model and material integration",
      "Prepare or integrate appropriate assets with considered lighting, materials and texture budgets.",
      "blender"
    ],
    [
      "Interactive product behaviour",
      "Connect rotation, selection and configuration controls to understandable interface feedback.",
      "threejs"
    ],
    [
      "Performance and fallbacks",
      "Manage pixel ratio, asset loading and rendering demand, with a usable alternative when WebGL is unavailable.",
      "webgl"
    ],
    [
      "3D product configurators",
      "Let customers switch colours, materials or parts and see the selected combination from different angles before enquiring.",
      "javascript"
    ],
    [
      "Interactive product hotspots",
      "Add selectable details that explain features, dimensions or assembly steps while keeping camera controls usable on touch screens.",
      "react"
    ]
  ],
  "tools": [
    {
      "name": "Three.js",
      "logo": "threejs",
      "role": "Interactive 3D"
    },
    {
      "name": "Blender",
      "logo": "blender",
      "role": "3D asset production"
    },
    {
      "name": "React",
      "logo": "react",
      "role": "Interface components"
    },
    {
      "name": "WebGL",
      "logo": null,
      "role": "Browser rendering"
    }
  ],
  "solutionsHeading": "Built for the way your business works.",
  "solutions": [
    [
      "Product viewers",
      "Let people inspect an object from useful angles with accessible interface controls."
    ],
    [
      "Visual configurators",
      "Show selected materials or product options within a controlled scene."
    ],
    [
      "Spatial storytelling",
      "Use camera and scene transitions to explain a product or process with restraint."
    ]
  ],
  "processHeading": "From a clear brief to a working experience.",
  "process": [
    [
      "Understand",
      "What should a buyer learn by rotating or exploring the product? We identify what visitors need to inspect or configure in the interactive 3D scene."
    ],
    [
      "Shape",
      "How detailed can the model be on the phones your customers use? We plan model assets, camera views and a rendering budget for target devices."
    ],
    [
      "Create",
      "Can someone inspect the important features using touch controls? We build the Three.js scene, lighting and controls inside the website interface."
    ],
    [
      "Review & deliver",
      "What experience is available when a device cannot render the scene? We test interaction speed, reduced motion and the fallback for devices without WebGL."
    ]
  ],
  "reasons": [
    [
      "The scope follows the problem",
      "We start with your 3D assets, product options, interaction goals and target devices, so the work addresses the actual need rather than an assumed package."
    ],
    [
      "Connected specialists",
      "The three.js 3d development brief is considered alongside the content, design and systems it depends on. Decisions are reviewed in context."
    ],
    [
      "A reviewable delivery",
      "You see the direction before the final delivery. We agree what is included, how feedback is handled and what your team needs to own afterwards."
    ]
  ],
  "faqs": [
    [
      "What files do you need for a 3D product viewer?",
      "Send the available 3D model, reference photos, material details and the product options customers should inspect. Model complexity and texture size help determine how much preparation the scene needs."
    ],
    [
      "Do customers need to interact with the 3D scene to buy?",
      "Keep price, specifications and the purchase action available in the regular interface. A static product image or gallery can support the same decision when the scene is still loading."
    ],
    [
      "Will 3D slow down the website?",
      "It can if assets and rendering are uncontrolled. We plan model complexity, texture sizes, loading and render frequency, and test representative devices before launch."
    ],
    [
      "What happens on a device without WebGL?",
      "The experience should retain useful static content and conventional controls or imagery. A 3D scene should not be the only way to understand the product or complete a task."
    ],
    [
      "What do you need to estimate the project?",
      "Share your 3D assets, product options, interaction goals and target devices. We use that information to define deliverables, dependencies, review rounds and an estimate. Timelines and fees depend on the agreed scope."
    ],
    [
      "Do you work with teams across Delhi NCR?",
      "Yes. Unnity Media is based in New Delhi and can coordinate three.js 3d development projects with teams in Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad."
    ]
  ],
  "related": [
    "frontend-development",
    "shopify-development",
    "ui-ux-design"
  ],
  "heroVisual": {
    "initial": "T",
    "reference": "/images/ServiceBg.png",
    "treatment": "Extruded letter with violet rim lighting and animated silhouette particles"
  },
  "photography": {
    "primary": "/images/services/process-development.webp",
    "primaryAlt": "Software developer working with code on a laptop",
    "secondary": "/images/services/process-design.webp",
    "secondaryAlt": "Designer working on a digital tablet"
  }
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceLayout service={service} />;
}

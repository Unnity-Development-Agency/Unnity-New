import { industries } from "../industries.js";
import portfolio from "../projects.json" with {type:"json"};
import { marketing } from "./marketing.js";
import { industryAudience } from "./topics.mjs";
import { STEPS, workIntro } from "../../components/work-steps.mjs";

const messages = {
  "lawn-mowers": "Help gardeners compare cutting widths, power options and prices with product guides, search ads and local dealer pages.",
  apparel: "Bring new collections to shoppers through social campaigns, then make it easy to choose a fit and check out on mobile.",
  "home-furnishing": "Show how fabrics, colours and textures look in real rooms with styled product pages, short videos and shopping ads.",
  "home-furniture": "Help shoppers compare sizes, materials and finishes online before they visit a showroom or order for delivery.",
  "home-improvement": "Turn renovation searches into enquiries with project galleries, local search campaigns and clear quote forms.",
  "office-furniture": "Reach procurement teams with workspace case studies, searchable catalogues and simple bulk enquiry forms.",
  "dentist-dental-equipment": "Help patients find a nearby clinic and help practices compare equipment through local search, treatment pages and product demos.",
  dermatologist: "Help people find your clinic, understand the services you offer and book a consultation from their phone.",
  fmcg: "Put your products in front of shoppers through marketplace ads, creator videos and product pages built for repeat purchases.",
  "kitchen-appliances": "Show appliances in action with comparison pages, recipe videos and shopping campaigns that connect buyers with retailers.",
  "room-freshness-diffusers": "Help customers choose a scent for each space with fragrance guides, product videos and refill reminders.",
  "book-publishing-house": "Introduce readers to new authors with launch campaigns, sample chapters and clear links to buy each edition.",
  fitness: "Reach potential members near your studio with trainer videos, local search campaigns and easy trial bookings.",
  "b2b-apparel-sourcing-platform": "Connect fashion buyers with manufacturers through supplier profiles, LinkedIn campaigns and sample requests.",
  "study-abroad": "Guide students from course searches to counselling appointments with destination pages and intake campaigns.",
  "b2b-shipping-automation-solution": "Reach ecommerce teams comparing shipping tools with integration guides, search ads and product demo campaigns.",
  hotels: "Turn destination searches into direct bookings with local SEO, room photography and a mobile reservation flow.",
  "pet-industry": "Help pet owners discover the right products with care guides, creator demos and shopping campaigns.",
  telecom: "Help travellers compare coverage, data plans and activation steps before they choose a SIM or eSIM.",
  "music-distribution-platform": "Reach independent artists with release guides, creator campaigns and a clear path to uploading their first track.",
  architecture: "Show prospective clients the projects most relevant to their brief with portfolio pages, local SEO and consultation forms.",
  law: "Connect people searching for legal guidance with relevant practice pages, educational content and enquiry forms.",
  cabs: "Make routes, fares and pickup options easy to find through local search campaigns and mobile bookings.",
  jewellery: "Help shoppers explore collections with close-up videos, occasion guides and private viewing appointments.",
  "mens-belts-wallets": "Show the details buyers look for with fit guides, leather care content and shopping ads for gifting occasions.",
  drones: "Reach buyers researching aerial equipment with flight demos, specification comparisons and training enquiries.",
  "wedding-matrimonial": "Help couples and families explore your services through local search, real stories and simple registration forms.",
  "solar-lights": "Help buyers compare brightness, battery life and installation options with product demos and shopping ads.",
  candles: "Introduce scent collections through styling videos, seasonal gifting campaigns and easy-to-shop bundles.",
  beauty: "Help shoppers discover products through creator tutorials, ingredient guides and mobile storefronts.",
  "entertainment-celebrations": "Turn celebration ideas into bookings with venue tours, local search ads and clear package comparisons.",
  steel: "Reach industrial buyers searching for specific grades and dimensions with technical product pages and quotation forms.",
  it: "Show decision makers how your software solves their problems with case studies, technical SEO and demo campaigns.",
  "space-saving": "Show how a product fits into a smaller room with before-and-after videos, dimension guides and shopping ads.",
};

const cards = [
  {
    name: "Performance Marketing",
    summary: "Run Google and Meta ads, track enquiries and sales, and adjust spend based on the cost of each result.",
    slug: "google-ads",
    logo: "google-ads",
  },
  {
    name: "Website & App Development",
    summary: "Build responsive websites and mobile apps that make it easy to browse, book, enquire or buy.",
    slug: "website-development",
    logo: "app-development",
  },
  {
    name: "SEO & GEO Optimization",
    summary: "Improve technical SEO and structure your content so search engines and AI assistants can understand your services.",
    slug: "seo-optimization",
    logo: "seo-optimization",
  },
  {
    name: "Social Media Marketing",
    summary: "Plan posts, short videos and creator collaborations around the questions your customers ask.",
    slug: "social-media-marketing",
    logo: "social-media-marketing",
  },
  {
    name: "Brand Strategy",
    summary: "Define who you serve, what sets you apart and how your brand should look and sound across channels.",
    slug: "brand-consultation",
    logo: "brand-consultation",
  },
  {
    name: "Website Audit & Maintenance",
    summary: "Check speed, security and broken links, keep your site updated and review local listings with GMB audits.",
    slug: "website-audit",
    logo: "google-my-business-audit",
  },
];


export function industryContent(slug, copy = {}) {
  const industry = industries.find(item => item.slug === slug);
  if (!industry) return;
  const {title} = industry;
  const {project, fallback} = portfolio.industries[slug];
  const work = portfolio.projects[project ?? fallback];
  const story = marketing[slug];
  const sections = [];
  const values = {};
  function section(name, entries) {
    sections.push({name, fields:entries.map(([key,label,value]) => {
      values[key] = copy[key] ?? value;
      return {key,label,value};
    })});
  }
  section("Hero", [
    ["title","Main heading","Digital marketing for"],
    ["accent","Highlighted industry",title],
    ["intro","Introduction",messages[slug]],
    ["primary","Quote button","Get a quote"],
    ["secondary","Services button","Explore services"],
    ...["Industries","Services","Countries"].map((label,i)=>["stat"+i,"Counter "+(i+1)+" label",label])
  ]);
  section("Marketing Q&A", [
    ["question","Customer question",story.question],["answer","Answer",story.answer],
    ...story.steps.map((text,i)=>["tip"+i,"Tip "+(i+1),text])
  ]);
  section("Marketing services", [
    ["servicesHeading","Heading","Marketing Services for "+title],
    ["servicesBody","Introduction","Help customers find "+industryAudience(slug)+" in local Google searches and AI answers."],
    ["cardAction","Service button","Explore service"],
    ...cards.flatMap((card,i)=>[
      ["card"+i+"Heading","Service "+(i+1)+" title",card.name],
      ["card"+i+"Body","Service "+(i+1)+" description",card.summary]
    ])
  ]);
  section("How we work", [
    ["workHeading","Heading","How we work with you"],["workIntro","Introduction",workIntro],
    ...STEPS.flatMap((step,i)=>[
      ["work"+i+"Heading","Step "+(i+1)+" title",step.title],
      ["work"+i+"Body","Step "+(i+1)+" description",step.text]
    ])
  ]);
  section("Project spotlight", [
    ["projectHeading","Section heading",project ? "Our work in "+title : "Featured website project"],
    ["projectCaption","Caption",work.caption],["projectCategory","Category",work.category],
    ["projectTitle","Project name",work.title],["projectDescription","Description",work.description],
    ...work.serviceCopy.map((part,i)=>[
      "projectPart"+i,
      ["Text before first link","First service link","Text between links","Second service link","Text after second link"][i],
      typeof part === "string" ? part.trim() : part.label
    ]),
    ["projectAction","Visit button","Visit Work"]
  ]);
  const serviceCopy = work.serviceCopy.map((part,i)=>{
    const replacement = copy["projectPart"+i];
    if (!replacement) return part;
    if (typeof part !== "string") return {...part,label:replacement};
    return (i && !/^[.,;:!?]/.test(replacement) ? " " : "") + replacement +
      (i < work.serviceCopy.length - 1 ? " " : "");
  });
  return {sections, values,
    story:{question:values.question, answer:values.answer, steps:story.steps.map((_,i)=>values["tip"+i])},
    cards:cards.map((card,i)=>({...card,name:values["card"+i+"Heading"],summary:values["card"+i+"Body"]})),
    work:{...work,serviceCopy,caption:values.projectCaption,category:values.projectCategory,title:values.projectTitle,description:values.projectDescription}
  };
}

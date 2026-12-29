import { industries } from "../industries.js";
import portfolio from "../projects.json" with {type:"json"};
import { marketing } from "./marketing.js";
import { industryServices } from "./industry-services.mjs";
import { STEPS, workIntro } from "../../components/work-steps.mjs";

// Keep the performance card in its original CMS slot while linking to the channel discussed.
const campaignByIndustry = {
  apparel: "meta-ads",
  "office-furniture": "linkedin-ads",
  fmcg: "amazon-ads",
  "room-freshness-diffusers": "meta-ads",
  fitness: "meta-ads",
  "b2b-apparel-sourcing-platform": "linkedin-ads",
  "music-distribution-platform": "social-performance-combo",
  jewellery: "meta-ads",
  "mens-belts-wallets": "meta-ads",
  candles: "meta-ads",
  beauty: "meta-ads",
  it: "linkedin-ads",
};

const cards = [
  {
    name: "Performance Marketing",
    slug: "google-ads",
    logo: "google-ads",
  },
  {
    name: "Website & App Development",
    slug: "website-development",
    logo: "app-development",
  },
  {
    name: "SEO & GEO Optimization",
    slug: "seo-optimization",
    logo: "seo-optimization",
  },
  {
    name: "Social Media Marketing",
    slug: "social-media-marketing",
    logo: "social-media-marketing",
  },
  {
    name: "Brand Strategy",
    slug: "brand-consultation",
    logo: "brand-consultation",
  },
  {
    name: "Website Audit & Maintenance",
    slug: "website-audit",
    logo: "google-my-business-audit",
  },
];


export function industryContent(slug, copy = {}) {
  const industry = industries.find(item => item.slug === slug);
  if (!industry) return;
  const { audience, intro, focus, summaries } = industryServices[slug];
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
    ["title","Main heading","Digital Marketing Agency for"],
    ["accent","Highlighted industry",audience],
    ["intro","Introduction",intro],
    ["primary","Quote button","Get a quote"],
    ["secondary","Services button","Explore services"],
    ...["Industries","Services","Countries"].map((label,i)=>["stat"+i,"Counter "+(i+1)+" label",label])
  ]);
  section("Marketing Q&A", [
    ["question","Customer question",story.question],["answer","Answer",story.answer],
    ...story.steps.map((text,i)=>["tip"+i,"Tip "+(i+1),text])
  ]);
  section("Marketing services", [
    ["servicesHeading","Heading","Marketing Services for "+audience],
    ["servicesBody","Introduction",focus],
    ["cardAction","Service button","Explore service"],
    ...cards.flatMap((card,i)=>[
      ["card"+i+"Heading","Service "+(i+1)+" title",card.name],
      ["card"+i+"Body","Service "+(i+1)+" description",summaries[card.slug]]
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
    ["projectHeading","Section heading",project ? "Our work in "+industry.title : "Featured website project"],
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
    cards:cards.map((card,i)=>{
      const campaign = card.slug === "google-ads" && campaignByIndustry[slug];
      return {
        ...card,
        ...(campaign && {slug:campaign,logo:campaign}),
        name:values["card"+i+"Heading"],summary:values["card"+i+"Body"],
      };
    }),
    work:{...work,serviceCopy,caption:values.projectCaption,category:values.projectCategory,title:values.projectTitle,description:values.projectDescription}
  };
}

import { targetsIndia } from "../../../src/app/components/services/market-plan.mjs";
import { searchMetadata, solutionHeadings } from "../../../src/app/components/services/search-copy.mjs";
import { industryContent } from "../../../src/app/industry/[slug]/content.mjs";
import { templateKeys, variablesFor } from "../../../src/lib/service-template.mjs";
import { FILMS } from "../../../src/app/components/AigeneratedVideoparts/films.js";
import { USE_CASES } from "../../../src/app/components/AigeneratedVideoparts/uses.mjs";
import { STEPS } from "../../../src/app/components/AigeneratedVideoparts/production.mjs";
import filmText from "../../../src/app/components/AigeneratedVideoparts/film-text.json" with {type:"json"};
import { catalog, sources } from "./catalog.js";
import { directoryGroups } from "../../../src/app/components/services/directory-groups.js";
import { localize, localFaqs } from "../../../src/app/components/services/localize.mjs";
import { localIntro } from "../../../src/app/components/services/briefs.mjs";
import { localService, localFilm } from "../../../src/app/components/services/market-content.mjs";
import strengths from "../../../src/app/components/services/service-strengths.json" with { type: "json" };
import catalogue from "../../../src/app/components/services/service-catalogue.json" with { type: "json" };

const contact = name => ({
  directoryLink:"All services", contactLabel:"LET’S MAKE IT HAPPEN", contactTitle:name ? "Discuss your " + name + " project" : "Discuss your project",
  contactText:"Share the challenge. We’ll help shape the next step.", contactButton:"Let’s talk", book:"Book a conversation",
});

export function template(state, path) {
  if (path.startsWith("/industry/")) return industryContent(path.slice(10))?.sections;
  const { locations } = catalog(state);
  const location = locations.find(l => l.prefix === path) ||
    locations.find(l => l.prefix === path.slice(0, path.lastIndexOf("/")));
  if (!location) return;
  const slug = path.slice(location.prefix.length + 1);
  if (slug && !sources.has(slug)) return;
  const { city, market } = location;
  const country = market === "india" ? "" : market === "united-arab-emirates" ? "UAE" : location.country;
  const sections = [];
  function section(name, values) {
    const fields = Object.entries(values).filter(([,v]) => typeof v === "string").map(([key,value]) => ({key,value}));
    sections.push({ name, fields });
    return (key,label,value) => fields.push({key,label,value});
  }
  function filmSection(name, fields) {
    const add = section(name, {});
    Object.entries(fields).forEach(([key,value],i) => add(key, (key.endsWith("Title") ? "Heading " : "Copy ") + (i+1), value));
    return add;
  }
  function pairs(name, values, prefix, items) {
    const add = section(name, values);
    items.forEach(([title,text],i) => {
      add(prefix+i+"Title", (prefix === "faq" ? "Question " : "Title ") + (i+1), title);
      add(prefix+i+"Text", (prefix === "faq" ? "Answer " : "Description ") + (i+1), text);
    });
  }
  if (!slug) {
    section("Hero", {
      eyebrow:"Unnity / " + (country || "India"), title:"Digital marketing & web development", accent:"in " + city + ".",
      intro:"Our digital marketing agency builds websites and mobile apps, manages Google Ads campaigns and helps businesses improve their SEO and visibility in AI search.",
      primary:"Browse all " + catalogue.length + " services", secondary:"Discuss a project",
    });
    section("Service directory", { directoryLabel:"OUR EXPERTISE", directoryTitle:"Explore our services.", directoryIntro:"Choose a category or search by service, platform or technology." });
    for (const group of directoryGroups) {
      const add = section(group.title, {});
      add(group.id+"Title", "Category heading", group.title === "Web & Apps" ? "Web & App Development" : group.title);
      add(group.id+"Intro", "Category description", group.description);
      for (const item of catalogue.filter(i => i.category === group.title)) {
        add(item.slug+"Name", item.name+" · Name", item.name);
        add(item.slug+"Summary",item.name+" · Description",item.summary);
      }
    }
    section("Project planning", {
      planningLabel:"PROJECT PLANNING", planningTitle:"Planning a project in " + city,
      planningText:country ? "Explore marketing, design and development services for businesses in " + city + ", " + country + ". Our New Delhi team works remotely with you to plan campaigns, build your website and review results in your time zone." : localIntro(city),
      planningHint:"Tell us who you want to reach, what you already have and how you measure success.",
      websiteLink:"Build a better website", socialLink:"Connect content and campaigns", filmLink:"Explore AI films",
    });
    section("Contact",contact());
    return sections;
  }
  const film = slug === "ai-generated-videos";
  const area = location.prefix === "/services" ? undefined : city;
  let service = { ...localize(sources.get(slug), area), city:area, country };
  const search = searchMetadata({slug, city, country: market === "india" ? undefined : market, countryName: country});
  const filmContent = film && localFilm(city, country);
  if (!film) {
    if (area) localFaqs(service,city,country);
    service = localService(service);
  }
  const name = film ? "AI Video Production" : service.name;
  if (film) {
    section("Film hero", { eyebrow:"AI VIDEO PRODUCTION", title:"AI-generated videos in " + (area || "Delhi NCR") + ".",accent:"Produced like real films.",
      intro:filmContent.defaults.intro || "AI ad films, product videos and brand stories, written and directed by Unnity. From an unbuilt product to an impossible scene, we take the idea through script, edit, sound and colour.",
      primary:"Brief us on a film", secondary:"See the films" });
  } else {
    const hero = section("Hero", { breadcrumb:"Services in "+city, breadcrumbName:name, eyebrow:"Unnity", title:search?.heading || name, accent:area ? "for " + (targetsIndia(slug, country) ? "India" : area) : "in Delhi NCR", intro:service.intro, primary:service.cta, secondary:"See what’s included" });
    service.signals.forEach((s,i) => hero("signal"+i,"Highlight "+(i+1),s));
    pairs("Solutions", { solutionsLabel:"Our solutions", solutionsMenu:"All solutions", solutionsTitle:solutionHeadings[slug] || name+" solutions",solutionsIntro:service.solutionsIntro || service.intro }, "solution", service.solutions);
    pairs("What’s included", {scopeLabel:name+" · "+(area || "Delhi NCR"),scopeAction:"Enquire by email",scopeTitle:"What’s included in "+name}, "scope", service.capabilities);
  }
  if (film) {
    const gallery = filmSection("Film gallery",filmText.gallery);
    FILMS.forEach((f,i) => {
      gallery("film"+i+"Title","Film "+(i+1),f.title);
      if (f.description) gallery("film"+i+"Text","Description "+(i+1),f.description);
    });
    pairs("Use cases",{...filmText.uses,uses1Text:filmContent.defaults.uses1Text || filmText.uses.uses1Text},"case",USE_CASES.map(c=>[c.title,c.text]));
  }
  section("Technology stack", {techTitle:"Technology Stack Showcase", techIntro:"A curated ecosystem of mobile, web, backend, cloud, design, and AI tools we use to build scalable digital products"});
  const reasons = localize(strengths[slug],area);
  pairs("Why choose Unnity", {whyLabel:"Unnity · "+(area || "Delhi NCR"),whyNote:"Worth knowing",whyTitle:"Why choose Unnity for "+name+"?",whyIntro:reasons.intro}, "reason", reasons.points.map(p => [p.title,p.copy]));
  if (!film) {
    const steps = ["Understand","Shape","Create","Review & deliver"];
    pairs("Process", {processLabel:"Our approach",processTitle:"Our "+name+" process"}, "step", service.process.map((p,i)=>[steps[i],p[1]]));
  }
  if (film) {
    filmSection("Production approach",{...filmText.approach,approach1Text:filmContent.defaults.approach1Text || filmText.approach.approach1Text});
    pairs("Film process",filmText.production,"filmStep",STEPS.map(s=>[s.title,s.text]));
  }
  if (film) filmSection("Campaign delivery",filmText.delivery);
  pairs("Frequently asked questions", film ? {faqTitle:"Before we make the first frame.",faqIntro:search?.faqIntro} :
    {faqLabel:"FREQUENTLY ASKED QUESTIONS", faqTitle:name+" FAQs",faqIntro:(!targetsIndia(slug, country) && search?.faqIntro) || "What to know about "+name.toLowerCase()+", project scope and working together."},
    "faq",film ? filmContent.faqs : service.faqs);
  if (!film) section("Contact",contact(name));
  return sections;
}

export function pageContext(state,path,scope) {
  const { locations, rows } = catalog(state);
  if (path.startsWith("/industry/")) {
    const row = rows.find(r => r.key === path && r.group === "Industries");
    const keys = templateKeys(path);
    if (!row || !Object.hasOwn(keys,scope)) return;
    return { keys, key:keys[scope], variables:{industry:row.name,slug:row.url.split("/").pop()} };
  }
  const loc = locations.find(l=>l.prefix === path) ||
    locations.find(l=>l.prefix === path.slice(0,path.lastIndexOf("/")));
  if (!loc) return;
  const slug = path.slice(loc.prefix.length + 1);
  if (slug && !sources.has(slug)) return;
  const keys = templateKeys(path,slug);
  if (!Object.hasOwn(keys,scope)) return;
  const name = slug === "ai-generated-videos" ? "AI Video Production" : sources.get(slug)?.name;
  const url = rows.find(r=>r.key === (slug ? "/services/"+slug : path)).url;
  const variables = variablesFor(slug,name,loc.prefix === "/services" ? undefined : loc.city,
    loc.market === "united-arab-emirates" ? "UAE" : loc.country,url);
  return { keys, key:keys[scope], variables };
}

import {
  markets, examples, indiaCases, recoveryFaqs, recoverySections, regions,
  campaigns, profileChecks, buyingQuestions, scenarios, playbooks, guidance,
  releases, featureChecks, addressChecks, creativeChecks, auditOutcomes,
} from "./market-data.mjs";
import { marketReady } from "./market-plan.mjs";
import { FILM_FAQS } from "./film-faq.mjs";
import { slugify } from "../../../lib/paths.mjs";
import { CONTACT } from "../contact.mjs";

export function marketContent(slug, city = "Delhi", country) {
  const key = country === "UAE" || country === "UAE (Dubai)" ? "united-arab-emirates" : slugify(country || "india");
  const context = markets[key]?.[city];
  if (!context || !marketReady(city, slug, key === "india" ? undefined : key)) return null;
  const { task, profile, stock, feature, expected } = context;
  const plan = playbooks[slug];
  const location = city === "Newcastle" ? (key === "australia" ? "Newcastle, NSW" : "Newcastle upon Tyne") : city;
  const [address, coverage, currency] = regions[key];
  const profileStep = profileChecks[slug];
  const marketplace = /^(amazon|flipkart|myntra|meesho|blinkit)-ads$/.test(slug);
  const search = slug === "google-ads";
  const custom = search && campaigns[key + "/" + city];
  const technical = featureChecks[slug] || /^(authentication|backend|frontend|react-native|ios-|android-)/.test(slug);
  const build = /development|ui-ux/.test(slug);
  const reach = /ads$|social-performance/.test(slug);
  let strategy = technical ? releases[key].strategy : guidance[key][build ? "build" : reach ? "reach" : "story"];
  const domestic = key === "india" && indiaCases[city];
  const sample = examples[key]?.[city];
  const topic = technical ? "technical" : build ? "product" : reach || slug === "seo-optimization" ? "search" : "media";
  let intro, solutions, localQuestion;

  if (profileStep) {
    intro = `${plan.intro} For a business in ${location}, that can mean checking ${profile}.`;
    solutions = `${profileStep} ${domestic ? domestic.profile : `For a listing in ${location}, document ${profile}. Compare the ${address} with current records.`}`;
    strategy = "If customers never visit the operating address, check service-area eligibility and keep the private address hidden. For a storefront, verify permanent signage and customer access.";
    localQuestion = [`How do you check a business address in ${location}?`,
      city === "Dubai" ? "Use Dubai Municipality’s Makani location information to cross-check the building. Confirm the unit and customer entrance with the business before changing the pin." : addressChecks[key]];
  } else if (custom) {
    [intro, solutions] = custom;
    localQuestion = custom.slice(2);
  } else if (search) {
    intro = `“${sample.question}” For Google Ads in ${location}, match searches like this to ${coverage} and measure cost per qualified lead in ${currency}.`;
    solutions = `For ${location}, compare search terms about ${task} with actual enquiries. Check the landing page before raising bids. ${sample.decision}`;
    localQuestion = [`How do you screen Google Ads leads in ${location}?`, `Check the requested address against ${coverage}. Compare the cost per accepted enquiry with the cost per completed job and review the searches behind rejected leads.`];
  } else if (marketplace) {
    intro = `${plan.intro} For a seller in ${location}, check ${stock} before increasing bids.`;
    solutions = `${plan.action} For a seller in ${location}, review ${stock} alongside campaign spend in ${currency} and refunds by variant.`;
    strategy = "Confirm the seller account, destination marketplace and available ad formats. Exclude items that cannot be supplied at the advertised price.";
    localQuestion = [`Which products should we promote from ${location}?`, "Start with reliable stock and positive margin after fees. Pause ads if the listing promises more than the seller can supply."];
  } else if (featureChecks[slug]) {
    intro = `${plan.intro} In ${location}, for example, we could ${featureChecks[slug]} ${feature}.`;
    solutions = `${plan.action} For example, test ${feature} in ${location}. ${auditOutcomes[slug] || expected}`;
    localQuestion = [`What should the ${location} team keep after the review?`, plan.deliverable];
  } else {
    const example = `${scenarios[slug]} ${task}`;
    intro = `${plan.intro} In ${location}, for example, we can ${example}.`;
    const check = domestic ? domestic[topic] : technical || build
      ? `Test ${feature}. ${expected}`
      : creativeChecks[slug] || sample.decision;
    solutions = `${plan.action} ${domestic || technical || build
      ? `Here’s how that could work in ${location}. ${check}`
      : `A customer in ${location} might ask, “${sample.question}” ${check}`}`;
    localQuestion = [`What will the ${location} team receive?`, plan.deliverable];
  }

  const metric = search
    ? "Divide ad spend by qualified enquiries, excluding duplicates and out-of-area requests. Compare that figure with the cost per confirmed customer."
    : plan.metric;
  const faqs = [
    [`How would you measure results in ${location}?`, search && sample
      ? `${metric} For this example, we would track ${sample.measure[0].toLowerCase() + sample.measure.slice(1)}.`
      : metric],
    ...(slug === "gmb-suspension-recovery" ? recoveryFaqs : []),
    localQuestion,
    ...(buyingQuestions[slug] || []),
    ["Where is the team supporting " + location + " based?",
      "Unnity is based at " + CONTACT.address + ". " +
      (city === "Delhi" ? "Email " + CONTACT.email + " to arrange a project discussion." :
        "We work remotely with teams in " + location + ". Email " + CONTACT.email + " with your preferred review time and time zone.")],
  ];
  return { key, intro, solutions, strategy, faqs };
}

export function localService(service) {
  const market = marketContent(service.slug, service.city, service.country);
  if (!market) return service;
  const sections = service.slug === "gmb-suspension-recovery" ? recoverySections : {};
  return {
    ...service, ...sections, intro: market.intro, solutionsIntro: market.solutions,
    process: (sections.process || service.process).map(([title, text], i) => [title, i === 1 ? text + " " + market.strategy : text]),
    faqs: [...service.faqs, ...market.faqs],
  };
}

export function localFilm(city, country) {
  const market = marketContent("ai-generated-videos", city, country);
  return {
    defaults: market ? { intro: market.intro, uses1Text: market.solutions, approach1Text: market.strategy } : {},
    faqs: [...FILM_FAQS.map(f => [f.question, f.answer]), ...(market?.faqs || [])],
  };
}

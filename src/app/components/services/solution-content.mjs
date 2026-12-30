import catalogue from "./service-catalogue.json" with { type: "json" };
import { playbooks } from "./service-playbooks.mjs";
import { projectScope } from "./project-scope.js";
import { targetsIndia } from "./market-plan.mjs";
import { solutionQuestions } from "./solution-questions.mjs";

// Examples for the first solution. These describe checks, not local search volumes.
const localChecks = {
  india: {
    leads: "In India, compare calls and WhatsApp enquiries by serviceable PIN code before increasing spend.",
    profile: "For an Indian branch, compare the PIN code, shop number and public entrance with the details customers see on Maps.",
    store: "For orders in India, compare prepaid and cash-on-delivery margins after failed deliveries and returns.",
    content: "For audiences in India, test the wording customers use in English and the local language your team supports.",
    build: "For users in India, test the complete mobile journey on a slower connection and retry after an interruption.",
    care: "For a team in India, schedule the retest in IST and check the busiest mobile journey before and after the change.",
  },
  "united-states": {
    leads: "In the United States, check the requested ZIP code against branch coverage and the time the call reached your team.",
    profile: "For a US location, check suite numbers, ZIP codes and the local phone number across Maps and the branch page.",
    store: "For US orders, compare shipping costs by ZIP code and show the estimated arrival date before checkout.",
    content: "For US audiences, state the time zone on launch offers and check that advertised prices match the destination page.",
    build: "For US users, test ZIP codes with leading zeros and show appointment times in the receiving office’s time zone.",
    care: "For US teams, compare event timestamps across time zones before classifying an order or enquiry as missing.",
  },
  australia: {
    leads: "In Australia, compare metro and regional enquiries by suburb and postcode where travel costs differ.",
    profile: "In Australia, match the suburb, state and postcode to the branch customers can actually visit.",
    store: "For Australian shoppers, compare metro and regional freight charges before offering a delivery date.",
    content: "For Australian audiences, show prices in AUD and distinguish metro delivery from regional dispatch times.",
    build: "For Australian users, test suburb and postcode combinations and confirm the correct state before saving an address.",
    care: "For teams in Australia, retest the same task from a metro and a regional connection before closing the issue.",
  },
  singapore: {
    leads: "In Singapore, compare searches by estate and nearby MRT station with bookings at the intended outlet.",
    profile: "In Singapore, verify the postal code, block and unit number alongside the entrance visitors should use.",
    store: "For Singapore orders, separate building delivery from collection and check whether unit details reach the courier.",
    content: "For Singapore audiences, name the outlet and show the nearest entrance or MRT exit when directions matter.",
    build: "For users in Singapore, check that block and unit numbers survive a form edit and appear in the final record.",
    care: "For teams in Singapore, compare the customer’s confirmation time with the record staff receive in SGT.",
  },
  "united-arab-emirates": {
    leads: "In the UAE, compare booked calls by emirate and language before shifting budget between Arabic and English ads.",
    profile: "For UAE branches, check the building name and map pin against the entrance shown in Arabic and English directions.",
    store: "For UAE orders, show prices in AED and confirm delivery coverage for the selected emirate.",
    content: "For UAE audiences, check that Arabic and English versions show the same offer, AED price and closing date.",
    build: "For UAE users, test Arabic and English layouts with the same selection and confirmation details.",
    care: "For UAE teams, retest affected Arabic and English pages, including right-to-left layouts where available.",
  },
  "united-kingdom": {
    leads: "In the UK, compare accepted enquiries by postcode district and check whether calls arrive during branch opening hours.",
    profile: "For UK branches, match the postcode and public opening hours to the branch page, including bank holiday changes.",
    store: "For UK orders, check postcode exclusions and the delivery cost shown before payment.",
    content: "For UK audiences, use prices in pounds and check offer dates against the relevant bank holiday calendar.",
    build: "For UK users, check postcodes with and without a space and show the same booking date in the confirmation.",
    care: "For UK teams, retest scheduled updates across clock changes and verify the local time shown to customers.",
  },
};

const marketplace = {
  "amazon-ads": ["Which Amazon listings are ready for ads?", "Check search relevance, stock and product detail pages. Compare advertising cost with the margin left on each order."],
  "flipkart-ads": ["Which Flipkart products should go live first?", "Start with eligible listings that have reliable stock. Check dispatch deadlines and cancellations before raising bids."],
  "myntra-ads": ["Which styles are ready for promotion?", "Check size availability, images and fit information. Review returns by size before promoting a collection more widely."],
  "meesho-ads": ["How much can I spend per delivered order?", "Subtract product cost, packaging, shipping and expected returns from the selling price to set a test limit."],
  "blinkit-ads": ["Where should a quick-commerce campaign start?", "Check which pack sizes are in stock in the target areas and compare sales at the times shoppers need them."],
};
const childByName = new Map(catalogue.map(item => [item.name, item.slug]));

const searchMarkets = {
  india: ["India", "INR", "the PIN codes you serve"],
  "united-states": ["the United States", "USD", "the ZIP codes each branch covers"],
  australia: ["Australia", "AUD", "the suburbs and postcodes you cover"],
  singapore: ["Singapore", "SGD", "the estates each outlet serves"],
  "united-arab-emirates": ["the UAE", "AED", "the emirates and languages your team supports"],
  "united-kingdom": ["the UK", "GBP", "the postcode districts you cover"],
};

function searchExample(index, city, country = "india") {
  const market = searchMarkets[country];
  if (!market) return null;
  const [name, currency, coverage] = market;
  if (index === 3) return `Before launch in ${name}, check ${coverage} and set call hours around staff availability.`;
  if (index === 4) return `For ${city}, compare ad spend and sales in the same currency, such as ${currency}, and count each order once.`;
  if (index === 5) return `For example, “website developer ${city} quote” suggests a buying decision. “How to build a website” suggests a learning goal.`;
  return null;
}

function topic({ slug, category }) {
  if (/^google-my-|^gmb-|^duplicate-listing/.test(slug)) return "profile";
  if (marketplace[slug] || /shopify|woocommerce|ecommerce/.test(slug)) return "store";
  if (/audit|maintenance|backup|support|monitoring|updates/.test(slug)) return "care";
  if (/development|ui-ux/.test(slug)) return "build";
  return category === "Performance Marketing" || /-ads$|social-performance/.test(slug) ? "leads" : "content";
}

function breakdown(service, index) {
  const { slug } = service;
  if (marketplace[slug]) {
    return [
      marketplace[slug],
      ["Which products deserve more budget?", "Rank products by delivered sales, available stock and profit after returns. Cap spend on variants close to selling out."],
      ["Do campaign reports match actual profit?", "Reconcile ad orders with cancellations, returns and payouts. Compare retained revenue against spend for the same products."],
    ][index];
  }
  if (solutionQuestions[slug]) return solutionQuestions[slug][index];
  if (["website-audit", "website-maintenance", "google-my-business-audit"].includes(slug)) {
    const child = playbooks[childByName.get(service.capabilities[index]?.[0])];
    if (child) return [child.question, child.action];
  }
  const plan = playbooks[slug];
  if (!plan) return null;
  return [
    ["What should we check first?", projectScope[slug]],
    ["What evidence will guide the next step?", plan.deliverable],
    ["How will we know the issue is resolved?", plan.metric],
  ][index];
}

export function solutionContent(service) {
  const { slug, country, city = "Delhi", copy = {} } = service;
  const plan = playbooks[slug];
  const intro = service.solutionsIntro || service.intro;
  const outsideIndia = targetsIndia(slug, country);
  const local = outsideIndia
    ? `For a team in ${city} selling in India, check Indian seller permissions, dispatch PIN codes and fulfilment costs before launch.`
    : localChecks[country || "india"]?.[topic(service)];
  const details = service.solutions.map(([title, text, preview], index) => {
    const pair = breakdown(service, index);
    if (!pair || copy["solution" + index + "Text"]) return { text };
    const [question, answer] = pair;
    if (preview === "shopify") return { text, question, answer, local: localChecks[country || "india"]?.store };
    const example = slug === "google-ads" && searchExample(index, city, country);
    return { text, question, answer, local: example || (index === 0 ? local : undefined) };
  });
  return {
    intro,
    question: copy.solutionsIntro ? undefined : slug === "google-ads"
      ? "Which Google Ads searches bring paying customers to my business?"
      : plan?.question,
    details,
  };
}

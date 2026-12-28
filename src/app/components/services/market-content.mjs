import { retail } from "./briefs.mjs";
import { playbooks } from "./service-playbooks.mjs";
import { marketReady } from "./market-plan.mjs";
import { markets } from "./market-context.mjs";
import { guidance, releases } from "./market-guidance.mjs";
import { FILM_FAQS } from "./film-faq.mjs";
import { slugify } from "../../../lib/paths.mjs";
import { CONTACT } from "../contact.mjs";

// Illustrative business decisions, not claims about the size of a local industry.
const workflows = {
  retail: ["stock checks and collection requests", "a reservation that turns into a purchase"],
  education: ["course enquiries and reservations", "an enquiry that leads to a paid booking"],
  office: ["company enquiries and repeat orders", "a quote approved by the purchasing team"],
  industry: ["specification requests and order confirmations", "a quote that becomes a purchase order"],
  fashion: ["size selections and stock reservations", "an order kept after the returns period"],
  events: ["time-sensitive bookings and supplier confirmations", "a booking confirmed before the event deadline"],
  gifts: ["personalisation details and dispatch dates", "an order accepted for the requested date"],
  home: ["appointment forms and delivery choices", "a consultation that leads to a confirmed order"],
  travel: ["reservations and last-minute changes", "a confirmed reservation rather than a date enquiry"],
};

const marketStocks = {
  Delhi: "dispatch cutoffs in Karol Bagh",
  Noida: "stock availability by sector",
  Gurugram: "weekday and weekend orders near Cyber City",
  Faridabad: "single units versus trade cartons",
  Lucknow: "festive stock and last dispatch dates",
};

const ads = {
  india: "Compare calls, WhatsApp enquiries and completed orders by PIN code. Separate brand searches from new customer searches before increasing bids.",
  "united-states": "Review location settings, ZIP coverage and call schedules. Separate people looking for a nearby provider from those planning a visit from another state.",
  australia: "Check suburb names, postcodes and travel limits against the areas you cover. Set bids separately for metro and regional work when costs differ.",
  singapore: "Compare searches by estate, nearby MRT station and service type. Send visitors to the right outlet and count confirmed appointments separately from directions.",
  "united-arab-emirates": "Separate emirates and language groups where support is available. Match Arabic and English searches to the right landing page and compare booked calls.",
  "united-kingdom": "Compare postcode coverage with enquiries accepted by each branch. Adjust call schedules for local opening times and bank holidays before expanding reach.",
};

function familyOf(slug) {
  if (/^google-my|^gmb-|^duplicate-|^seo-|ads$|social-performance/.test(slug)) return "reach";
  if (/^(authentication|backend|frontend|react-native|ios-|android-)|audit|maintenance|backup|monitoring|hosting|updates|bug-fixes/.test(slug)) return "technical";
  if (/development|ui-ux/.test(slug)) return "build";
  return "story";
}

const cityCampaigns = {
  "united-states/Austin": [
    "Reach people searching for your services in Austin. We separate local buyers from visitors planning ahead, then track which calls and forms turn into paying customers.",
    "We compare searches in Downtown and East Austin with the areas your team covers. Call records and form submissions show which keywords bring paying customers and where to cut wasted spend.",
    "Can we target only customers who are already in Austin?",
    "We can prioritise people in or regularly in the target area. Location signals are estimates, so we also check the service address on each enquiry. For advance bookings, we can test out-of-town searches separately.",
  ],
  "united-arab-emirates/Dubai": [
    "Reach customers searching for your services in Dubai. We plan Arabic and English campaigns around the areas you cover and track which calls and WhatsApp enquiries lead to bookings.",
    "We compare enquiries from Dubai Marina and Business Bay with actual appointments. Each language gets matching ad copy and a landing page your team can support, with costs measured in AED.",
    "Should I run separate Arabic and English Google Ads in Dubai?",
    "Yes, when your team can answer in both languages. Test each version with the same offer, record the language of each booking and compare cost per confirmed appointment before moving budget.",
  ],
  "india/Delhi": [
    "Bring in more relevant calls and orders from Delhi NCR. We match searches to the branches and PIN codes you serve, then check which enquiries become appointments or sales.",
    "We separate searches for a nearby store from requests for home delivery. By matching calls and forms to orders, we can see which Delhi localities bring in buyers and which keywords waste budget.",
    "How do I avoid paying for enquiries outside my Delhi service area?",
    "Start with the areas each branch can serve. Check the requested PIN code against the delivery list and compare it with the campaign location report before changing bids or excluding an area.",
  ],
};

export function marketContent(slug, city = "Delhi", country) {
  const key = country === "UAE" || country === "UAE (Dubai)" ? "united-arab-emirates" : slugify(country || "india");
  const context = markets[key]?.[city];
  if (!context || !marketReady(city, slug, key === "india" ? undefined : key)) return null;
  const [need, sector] = context;
  const [task, outcome] = workflows[sector];
  const family = familyOf(slug);
  const plan = playbooks[slug];
  const location = city === "Newcastle" ? (key === "australia" ? "Newcastle, NSW" : "Newcastle upon Tyne") : city;
  const marketplace = /^(amazon|flipkart|myntra|meesho|blinkit)-ads$/.test(slug);
  const strategy = family === "technical" ? releases[key].strategy : guidance[key][family];
  const copy = {
    reach: [
      "In " + location + ", we look for signs of real demand, such as " + outcome + ".",
      "For " + location + ", separate general enquiries from requests that lead to " + outcome + ".",
      "How do you tell whether a local enquiry is valuable in " + location + "?",
      "Start with a result your team can verify, such as " + outcome + ". If the request involves " + need + ", check that your team can fulfil it before counting it as a qualified lead.",
    ],
    story: [
      "In " + location + ", we address practical questions about " + task + " when they affect a purchase.",
      "For " + location + ", we test whether the message helps buyers take a clear next step towards " + outcome + ".",
      "What local details should we include for " + location + "?",
      "Choose details that change a buying decision. For a business handling " + need + ", show precisely what customers can expect and how to confirm availability.",
    ],
    build: [
      "In " + location + ", we test real tasks like " + task + " before launch.",
      "In " + location + ", we check that customers and staff see the same confirmation for " + task + ".",
      "Which customer journey should we test first in " + location + "?",
      "Choose the step that leads directly to revenue. If your team handles " + need + ", test a complete request, a change and a cancellation before launch.",
    ],
    technical: [
      "We schedule checks around " + location + " business hours and verify critical tasks such as " + task + ".",
      "For teams in " + location + ", we document how to repeat the check on pages used for " + task + ".",
      "How do you check that customers in " + location + " can still use the site?",
      "Pick a live business process, such as handling " + need + ". Record the expected result, repeat the task after a change and check the confirmation with a member of the local team.",
    ],
  }[family];
  if (marketplace) {
    copy[0] = "For sellers in " + location + ", check " + (marketStocks[city] || "stock, dispatch costs and delivery coverage") + " before raising bids.";
    copy[1] = "For " + location + ", compare margin by product after returns and delivery costs.";
    copy[2] = "Which items should we promote from " + location + "?";
    copy[3] = retail[city]?.goal || "Start with products that can be shipped reliably from " + location + ". Check stock, marketplace eligibility and the cost of delivering each order before agreeing on a spending limit.";
  }
  let intro = plan.intro + " " + copy[0];
  let solutions = plan.action + " " + copy[1];
  let localQuestion = copy.slice(2);
  if (slug === "google-ads") {
    solutions = "For " + location + ", we start with your search terms and sales records. " + ads[key];
    const custom = cityCampaigns[key + "/" + city];
    if (custom) {
      intro = custom[0];
      solutions = custom[1];
      localQuestion = custom.slice(2);
    }
  }
  const metric = slug === "google-ads"
    ? "Divide campaign spend by the number of genuine enquiries. Then compare the cost of winning a customer after removing duplicates and requests outside your service area."
    : slug === "creative-communication" ? "Ask viewers to identify the offer and next step without prompting. Compare the answers for each version before commissioning further edits." : plan.metric;
  const faqs = [
    ["How would you measure results in " + location + "?", metric + " Compare equally long periods before and after the change, allowing for seasonal peaks."],
    localQuestion,
    ["Where is the team supporting " + location + " based?",
      "Unnity Media is based at " + CONTACT.address + ". " +
      (city === "Delhi" ? "Email " + CONTACT.email + " to arrange a project discussion." :
        "We work remotely with teams in " + location + ". Email " + CONTACT.email + " with your preferred review time and time zone.")],
  ];
  return { key, intro, solutions, strategy, faqs };
}

export function localService(service) {
  const market = marketContent(service.slug, service.city, service.country);
  if (!market) return service;
  return {
    ...service, intro: market.intro, solutionsIntro: market.solutions,
    process: service.process.map(([title, text], i) => [title, i === 1 ? text + " " + market.strategy : text]),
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

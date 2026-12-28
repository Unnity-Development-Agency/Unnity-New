import { projectScope } from "./project-scope.js";
import { playbooks } from "./service-playbooks.mjs";
import { marketExample, targetsIndia } from "./market-plan.mjs";
const briefs = {
  Delhi: {
    example: "A retailer in Lajpat Nagar taking orders across Delhi",
    goal: "Separate in-store visits from delivery orders. Ask for a PIN code before promising delivery, and give shoppers who want to visit a clear route to the store.",
    measure:
      "Track confirmed orders by delivery area and store enquiries by branch.",
    film: "Show the product in use, then cut two endings. One gives directions to the shop and the other explains how to order from home.",
  },
  Noida: {
    example: "A Noida training centre serving Sector 62 and the Expressway",
    goal: "Let learners choose a centre and batch time before requesting a callback. Keep weekday sessions and weekend options separate so the right team receives each enquiry.",
    measure:
      "Compare attended trial classes by centre and time slot, alongside the cost of each booking.",
    film: "Follow a learner from a trial class to a finished project. Adapt the final frame to the centre and batch advertised.",
  },
  Gurugram: {
    example: "A workspace operator near Cyber City and Golf Course Road",
    goal: "Ask about team size, move-in date and preferred location. Give a team looking for a private floor a different path from a visitor booking a day pass.",
    measure:
      "Review completed tours and signed seats per location, with day passes reported separately.",
    film: "Build a tour around one working day. Use approved footage for the actual space and label any visualisation of a proposed fit-out.",
  },
  Faridabad: {
    example:
      "A Faridabad components supplier in the Neelam–Bata industrial area",
    goal: "Help procurement teams check materials, tolerances and minimum quantities before requesting a quote. Give repeat buyers a short route to reorder by part number.",
    measure:
      "Count quote requests with complete specifications and follow them through to purchase orders.",
    film: "Animate an assembly sequence using approved drawings. Check dimensions and part labels with an engineer before releasing the cut.",
  },
  Lucknow: {
    example:
      "A Lucknow apparel label with a Hazratganj store and online orders",
    goal: "Show fabric detail, sizing and dispatch dates before checkout. Offer an appointment option for local fittings and a separate path for customers ordering from outside Lucknow.",
    measure:
      "Compare fitting appointments, completed orders and size-related exchanges by channel.",
    film: "Pair close-ups of the actual embroidery with a styled sequence. Prepare Hindi and English cuts with separate calls to book a fitting or order online.",
  },
};

export function localIntro(city, country) {
  const sample = marketExample(city, country);
  if (sample)
    return (
      sample.title +
      " might receive a request like this. “" +
      sample.question +
      "” " +
      sample.decision
    );
  if (!briefs[city])
    return (
      "Explore marketing, creative and development services for businesses in " +
      city +
      "."
    );
  const { example, goal } = briefs[city];
  return (
    "Explore strategy, advertising, content and development with our New Delhi team. Example brief: " +
    example +
    ". " +
    goal
  );
}

const localActions = {
  Delhi: {
    search:
      "Give the shop a page with verified hours, directions and a landmark. Link product pages to delivery terms for customers searching from elsewhere in Delhi.",
    "Web & Apps":
      "Test an address that qualifies for delivery and one that requires pickup. Preserve the basket when a shopper switches between them.",
    "Performance Marketing":
      "Run store-visit and home-delivery messages separately. Restrict call campaigns to hours when the shop can answer.",
    Social:
      "Show the route from the nearest landmark in one post and a packed order in another. Tag enquiries by the post that prompted them.",
    "Strategy & Brand":
      "Check whether a returning shopper can recognise the storefront, parcel and online listing as the same business.",
  },
  Noida: {
    search:
      "Publish the batch schedule and directions on each genuine centre page. Link courses to the centres that actually teach them.",
    "Web & Apps":
      "Test what happens when the last seat fills while a learner is booking. Offer another batch without making them enter contact details again.",
    "Performance Marketing":
      "Keep the centre choice with the lead when it enters the CRM. Exclude registrations that were already confirmed from follow-up ads.",
    Social:
      "Invite instructors to answer one question about a trial class and direct viewers to that instructor’s next available session.",
    "Strategy & Brand":
      "Use the same course names across both centres and make different schedules easy to compare before a learner calls.",
  },
  Gurugram: {
    search:
      "Answer searches for both Gurgaon and Gurugram on the same location page. Include current desk options and a tour booking link for each real building.",
    "Web & Apps":
      "Keep tour calendars separate for each site. Test rescheduling a tour across buildings without creating a second lead.",
    "Performance Marketing":
      "Compare cost per attended tour for corporate teams and individual visitors. Pass the signed seat count back to the campaign review.",
    Social:
      "Show meeting rooms, access and visitor check-in for each building. Give each tour link a separate source tag.",
    "Strategy & Brand":
      "Interview the person signing the lease and the team using the space. Check which amenities matter to each before choosing the lead message.",
  },
  Faridabad: {
    search:
      "Build pages around part numbers, material grades and applications. Put specifications in readable tables and link the exact part to its quotation form.",
    "Web & Apps":
      "Carry the selected part number into the quote request. Test drawing uploads on mobile and confirm the sales team receives the right revision.",
    "Performance Marketing":
      "Separate procurement searches from repair and job queries. Ask sales to mark whether each request meets the minimum order quantity.",
    Social:
      "Ask an engineer to explain one inspection step using a cleared sample. Give buyers a link to the matching specification sheet.",
    "Strategy & Brand":
      "Compare the terminology in the product catalogue with real purchase orders. Keep part families consistent across labels and quotations.",
  },
  Lucknow: {
    search:
      "Use the terms customers use for fabrics and styles in product descriptions. Link the Hazratganj fitting page to directions, available times and alterations.",
    "Web & Apps":
      "Test a fitting request and an outstation order on the same phone. Ensure a store appointment never triggers a shipping charge.",
    "Performance Marketing":
      "Split fitting requests from shipped purchases in reporting. Pause date-sensitive promotions when the dispatch window closes.",
    Social:
      "Test a Hindi fitting guide and an English sizing walkthrough with the same garment. Compare saved posts and completed bookings.",
    "Strategy & Brand":
      "Document how each fabric and technique can be described accurately. Carry the same care instructions from product pages to packaging.",
  },
};

const retail = {
  Delhi: {
    example: "A Delhi seller dispatching orders from Karol Bagh",
    goal: "Separate fast-moving products from items that need replenishment. Check how late an order can arrive and still leave the warehouse that day.",
    measure:
      "Compare delivered margin by product after discounts, dispatch delays and returns.",
  },
  Noida: {
    example: "A Noida brand testing delivery across two groups of sectors",
    goal: "Use the same pack and price in both areas. Record when the item goes out of stock so a gap in availability is visible in the sales report.",
    measure:
      "Compare orders per available day and the cost of each completed delivery.",
  },
  Gurugram: {
    example: "A Gurugram seller testing weekday and weekend demand",
    goal: "Compare a small selection of products around Cyber City and residential sectors. Keep discounts stable and log changes to delivery estimates.",
    measure:
      "Review full-price sales and repeat purchases by delivery area where reporting permits.",
  },
  Faridabad: {
    example: "A Faridabad manufacturer introducing a direct retail range",
    goal: "Separate individual units from wholesale cartons. Show dimensions and pack counts clearly and test packaging before expanding delivery.",
    measure:
      "Check damaged deliveries, wrong-pack returns and contribution per dispatched unit.",
  },
  Lucknow: {
    example: "A Lucknow seller preparing for a festive launch",
    goal: "Confirm stock and dispatch cutoffs for each variant. Stop promoting items that can no longer reach customers before the occasion.",
    measure:
      "Compare orders delivered on time with cancellations and returns after the event.",
  },
};

export function briefText(city, service) {
  const { slug, country, name } = service;
  const sample = marketExample(city, country);
  if (targetsIndia(slug, country))
    return {
      briefTitle: "Selling in India from " + city,
      focusTitle: "Where will customers receive the product?",
      focus:
        "Your team can manage the project remotely. The delivery area for this campaign is in India. Confirm the seller account, eligible products and fulfilment partner before booking media.",
      action: playbooks[slug].action,
      measure: playbooks[slug].metric,
      quoteTitle: "What affects the quote?",
      quote: projectScope[slug],
    };
  if (sample)
    return {
      briefTitle: sample.title,
      focusTitle: sample.question,
      focus: sample.decision,
      outcome: sample.measure,
      action: playbooks[slug]?.action,
      measure: playbooks[slug]?.metric || sample.measure + ".",
      quoteTitle: "How to compare " + name + " proposals",
      quote: projectScope[slug],
    };
  if (service.country || !briefs[city])
    return {
      briefTitle: service.name + " for your market",
      focusTitle: "Remote collaboration",
      focus:
        "Our New Delhi team coordinates research, delivery and reviews remotely. We agree your target audience, service area, time-zone overlap and local requirements before starting.",
      quoteTitle: "Scope and delivery",
      quote:
        "Share your current setup, business goals and relevant account or website information. We define responsibilities, milestones and measurement around the agreed work.",
    };
  const isRetail =
    /^(amazon|blinkit|flipkart|meesho|myntra)-ads$|^(shopify|woocommerce)-development$/.test(
      service.slug,
    );
  const brief = isRetail ? retail[city] : briefs[city];
  const film = [
    "ai-generated-videos",
    "video-production",
    "ugc-video",
    "brand-generated-content",
  ].includes(service.slug);
  const focus = film ? brief.film : brief.goal;
  const topic =
    service.slug === "seo-optimization" ? "search" : service.category;
  const local = !isRetail && !film && localActions[city][topic];
  const action = [!service.parent && local, playbooks[slug]?.action]
    .filter(Boolean)
    .join(" ");

  return {
    briefTitle: brief.example,
    focusTitle: service.name + " in " + city,
    focus,
    ...(action ? { action } : {}),
    measure: playbooks[slug]?.metric || brief.measure,
    quoteTitle: "What affects the quote?",
    quote: projectScope[service.slug],
  };
}

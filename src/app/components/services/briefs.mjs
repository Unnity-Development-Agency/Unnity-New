import { projectScope } from "./project-scope.js";
import { playbooks } from "./service-playbooks.mjs";
import { marketExample, targetsIndia } from "./market-plan.mjs";
export const briefs = {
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
  const location = country ? city + ", " + country.replaceAll("-", " ").replace(/\b\w/g, c => c.toUpperCase()) : city;
  return "Our New Delhi team works with businesses in " + location +
    " to plan campaigns, build websites and measure enquiries and sales.";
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

export const retail = {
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

// Pair each local customer question with the work this service would involve.
const serviceResponses = {
  "creative-communication":
    "Open the ad with that question. Show the answer in one image and let the viewer try the next step.",
  "content-marketing":
    "Write a short guide that answers this first, then walk through one request the business could fulfil and one it would have to decline.",
  "reputation-management":
    "Look for reviews where the customer expected a different answer. Draft a reply that explains the options and names who can help.",
  "brand-consultation":
    "Ask sales and operations to answer separately. Use what both teams can promise as the starting point for the brand message.",
  "brand-identity-design":
    "Try the new type and colours on a mobile service card. Can a customer spot the answer and the booking link at a glance?",
  "ai-generated-videos":
    "Storyboard a short film around the request. Use AI for the opening concept and approved footage to show exactly what the customer gets.",
  "google-ads":
    "Group searches with this intent into one ad group. Check whether the landing page answers the question before asking for a phone number.",
  "meta-ads":
    "Test a click-to-message ad against a short lead form. Count how many people give the team enough detail to confirm the request.",
  "linkedin-ads":
    "Adapt the request for a company buyer. Test a procurement audience and ask about quantity, approval and repeat orders.",
  "amazon-ads":
    "Identify one item the customer could order by post. Keep searches for local visits and appointments out of the product campaign.",
  "chatgpt-ads":
    "Use this conversation to assess whether a sponsored offer fits the question. Prepare a page that explains eligibility before asking for details.",
  "snapchat-ads":
    "Put the question on the first vertical frame. Show the answer with the sound off and end with a single swipe action.",
  "seo-optimization":
    "Check which page appears for searches like this. Put the answer near the top and link to the relevant service.",
  "social-media-marketing":
    "Turn the answer into a pinned post. Give the inbox team a follow-up question for cases that need confirmation.",
  "influencer-marketing":
    "Ask a local creator to try the request in person and show where they needed help. Give the post its own enquiry link.",
  "ugc-video":
    "Have a customer record the steps on their phone, including the moment they find out whether the request is possible.",
  "vox-pop-videos":
    "Ask passers-by what information they would need before booking. Cut together contrasting answers with permission.",
  "brand-generated-content":
    "Film a team member answering the question with a real example. Save a shorter cut for direct messages.",
  "social-performance-combo":
    "Compare two organic answers, then promote the one that brings in more requests the team can actually fulfil.",
  "video-production":
    "Film the handover from the customer’s point of view. Include the confirmation step and a close-up of the finished work.",
  "website-development":
    "Put the answer beside the enquiry button. Let customers send their requirements without repeating the details on a second page.",
  "app-development":
    "Prototype a request screen followed by a status update. Let customers change their details while confirmation is pending.",
  "react-native-development":
    "Build one request flow for both platforms. Check that a saved draft survives switching apps on iOS and Android.",
  "ios-development":
    "Test opening the request from a notification on iPhone. Return the customer to the right screen after sign-in.",
  "android-development":
    "Try the form on a budget Android phone. Check that using Back or losing the connection preserves the customer’s answers.",
  "ui-ux-design":
    "Give someone this task on a phone. Watch where they hesitate before choosing an option or asking for help.",
  "frontend-development":
    "Build an accessible options panel that updates the summary as the customer changes their selection.",
  "backend-development":
    "Check availability on the server before confirming. Send the same request twice to verify the team receives one record.",
  "authentication-api-development":
    "Let a customer sign in midway through the request. Check that only the right account can reopen the saved details.",
  "threejs-development":
    "Mock up a rotating product view to show a detail that matters to the decision. Offer a still image on slower devices.",
  "shopify-development":
    "Show available options on the Shopify product page. Route custom requests to staff before taking payment.",
  "woocommerce-development":
    "Check the WooCommerce cart with an eligible item and a custom order. Make sure any restrictions appear before payment.",
  "wix-development":
    "Add a Wix enquiry form beside the answer. Confirm that staff receive the selected service with the visitor’s message.",
  "ai-chatbot-development":
    "Give the bot an approved answer and a clear reason to hand off. Test a request that needs a staff member to confirm availability.",
  "ai-powered-website-development":
    "Use the visitor’s wording to suggest a relevant service page. Show the source and let them correct the suggestion.",
  "google-my-business-audit":
    "Compare the profile’s hours, service area and contact options with what staff can offer this customer.",
  "gmb-suspension-recovery":
    "Check where service actually takes place. Gather evidence of the operating address and service model for the profile appeal.",
  "gmb-account-restriction-fix":
    "Identify the account responsible for the listing customers use. Review its access and restriction notice before requesting a review.",
  "gmb-verification-fix":
    "Prepare evidence showing who operates the business and how this service is provided for the available verification method.",
  "gmb-listing-not-showing":
    "Test a branded Maps search near the customer’s location. Check publication status before investigating search visibility.",
  "duplicate-listing-ownership-fix":
    "Follow both Maps results to see which reaches the right team. Document ownership and reviews before requesting a correction.",
  "gmb-rejected-updates-fix":
    "Compare the rejected profile edit with the public service page. Collect supporting evidence for the disputed detail.",
  "website-audit":
    "Follow the journey from the homepage to a confirmed enquiry. Record the first point where the visitor has to guess.",
  "website-speed-core-web-vitals-audit":
    "Time how soon the answer appears on a slow phone. Check whether the contact button moves while images load.",
  "mobile-responsive-website-audit":
    "Try submitting the request with the mobile keyboard open. Check for hidden fields and buttons covered by sticky navigation.",
  "technical-seo-indexing-audit":
    "Inspect the page that answers this question. Check its canonical URL, indexing directives and links from the service directory.",
  "broken-links-redirect-audit":
    "Open an older link to this service. Trace each redirect and check that the final page still answers the original question.",
  "website-security-ssl-audit":
    "Check the secure connection from the landing page through form submission, including any embedded booking tools.",
  "website-forms-conversion-audit":
    "Submit a test enquiry and compare the confirmation screen with the details that arrive in the team inbox.",
  "analytics-conversion-tracking-audit":
    "Trace a successful submission into analytics. Reload the confirmation page to check that the enquiry is counted once.",
  "website-accessibility-audit":
    "Use a keyboard and screen reader to find the answer, correct an invalid field and hear the submission confirmation.",
  "local-seo-location-pages-audit":
    "Check whether the city page explains local availability and sends the visitor to the team that handles this request.",
  "geo-ai-search-visibility-audit":
    "Compare AI search answers with published service terms. Note which sources support the answer and where details are missing.",
  "content-structured-data-audit":
    "Compare the visible answer with the service information in structured data. Flag conflicting details or unsupported claims.",
  "ecommerce-checkout-audit":
    "Take a sample order through checkout. Check when the buyer first sees eligibility, fees and the final total.",
  "website-maintenance":
    "Keep this request as a monthly test. Check the service page, contact route and confirmation after each release.",
  "website-updates-plugin-maintenance":
    "Run the same enquiry on staging before and after plugin updates. Compare the emails and saved fields.",
  "website-backup-restore-support":
    "Restore a backup in isolation and verify that the service page, form settings and a sample enquiry are recoverable.",
  "website-bug-fixes-technical-support":
    "Replay the customer’s steps on the affected device. Save a repeatable test for the point where the journey broke.",
  "website-uptime-error-monitoring":
    "Monitor the service page and a test submission separately so staff know when the form fails even if the page loads.",
  "website-security-maintenance":
    "Review who can access enquiry records. Confirm that routine security updates leave the public contact form usable.",
  "website-content-product-updates":
    "Update the answer across the service page, FAQ and confirmation email. Check each version against the latest staff guidance.",
  "website-performance-maintenance":
    "Track how quickly the booking controls respond after each content release. Investigate slowdowns before the next update.",
  "ongoing-seo-geo-maintenance":
    "Review search queries and AI answers each month. Refresh the source page when customers start asking for different details.",
  "hosting-domain-ssl-support":
    "Check that the domain, certificate and enquiry email still work together after a hosting change.",
};

export function briefText(city, service) {
  const { slug, country, name } = service;
  const plan = playbooks[slug];
  const sample = marketExample(city, country);
  const domestic = !country && briefs[city];
  if (!plan || (!sample && !domestic)) {
    return {
      briefTitle: name + " for your market",
      focusTitle: "Remote collaboration",
      focus:
        "Tell our New Delhi team which customers you serve and what they need to do. We’ll confirm the service area, access requirements and review times before work begins.",
      quoteTitle: "Scope and delivery",
      quote:
        projectScope[slug] ||
        "Agree on deliverables, responsibilities, milestones and a way to check the result.",
    };
  }

  const brief = {
    briefTitle: plan.question,
    problem: plan.problem,
    action: plan.action,
    deliverable: plan.deliverable,
    measure: plan.metric,
    quoteTitle: "What affects the quote?",
    quote: projectScope[slug],
  };

  if (targetsIndia(slug, country)) {
    return {
      ...brief,
      focusTitle: "Selling in India from " + city,
      focus:
        "Confirm the Indian seller account, fulfilment partner and supported delivery areas. The team can manage campaigns from " +
        city +
        " while measuring sales in India.",
    };
  }

  if (sample) {
    return {
      ...brief,
      focusTitle: sample.title,
      focus:
        "“" +
        sample.question +
        "” " +
        (serviceResponses[slug] || sample.decision),
    };
  }

  // Keep local scenarios illustrative. A neighbourhood example is not evidence of sales.
  const retailProject =
    /^(amazon|blinkit|flipkart|meesho|myntra)-ads$|^(shopify|woocommerce)-development$|^ecommerce-checkout-audit$/.test(
      slug,
    );
  const business = retailProject ? retail[city].example : domestic.example;
  const local = retailProject ? retail[city].goal : domestic.goal;
  const context = {
    "google-ads":
      "Check which search terms led to serviceable enquiries. " + local,
    "meta-ads":
      "Ask one qualifying question about the buyer’s location or timing. " +
      local,
    "seo-optimization":
      "Compare the affected landing page with the search intent behind it. " +
      local,
    "linkedin-ads":
      "Separate individual requests from company orders. Ask who signs off on the purchase and whether a repeat contract is possible.",
    "amazon-ads":
      "Pick a product suited to shipping. Separate marketplace searches for that item from requests for a local appointment or collection.",
    "ai-generated-videos": domestic?.film,
    "video-production": domestic?.film,
  };
  const profile = /^(google-my-business|gmb-|duplicate-listing)/.test(slug);
  const operations =
    /maintenance|backup|uptime|hosting|security|bug-fixes/.test(slug);
  let focus = context[slug];
  if (profile) {
    focus =
      "Check the listing for " +
      business.replace(/^An? /, "the ") +
      ". Establish whether customers visit a staffed site or staff travel to them before reviewing the address and service area.";
  } else if (operations) {
    focus =
      "Use the enquiry journey for " +
      business.replace(/^An? /, "the ") +
      " as a release check. Verify a test request still reaches the right team after the change.";
  } else if (!focus) {
    focus =
      (!retailProject &&
        !service.parent &&
        localActions[city]?.[service.category]) ||
      local;
  }
  return {
    ...brief,
    focusTitle:
      profile || operations ? "A practical check in " + city : business,
    focus:
      focus +
      (["linkedin-ads", "amazon-ads"].includes(slug) ? " " + local : ""),
  };
}

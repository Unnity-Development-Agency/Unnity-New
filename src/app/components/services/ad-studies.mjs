// Matching the original service indices preserves existing CMS field IDs.
// These are third-party examples published by Google, not client results.
export const adStudies = [
  {
    brand: "Volkswagen", market: "Middle East", topic: "Lead quality",
    metric: "28% lower", label: "cost per qualified lead",
    steps: ["Online enquiry", "Dealer follow-up", "Test drive"],
    insight: "Volkswagen fed dealership outcomes back into bidding. Cost per test drive also fell by 18%.",
    source: "en-all/think/measurement/volkswagen-middle-east-lead-gen/",
  },
  {
    brand: "Lucy & Yak", market: "United Kingdom", topic: "Product discovery",
    metric: "54%", label: "of paid Search orders came from new customers",
    steps: ["Product titles", "Shopping ads", "New customers"],
    insight: "The clothing brand tested product titles, imagery and a wider range of search terms.",
    source: "uk/resources/success-stories/lucy-and-yak/",
  },
  {
    brand: "HDFC ERGO", market: "India", topic: "Nine-week experiment",
    metric: "49% higher", label: "return on ad spend",
    steps: ["Target CPA", "Test target ROAS", "Compare revenue"],
    insight: "The insurer tested value-based bidding with broad match. Revenue rose 84% in the experiment.",
    source: "in/think/ai-excellence/hdfc-ergo-ai-powered-ads-insurance/",
  },
  {
    brand: "Bird & Blend Tea Co.", market: "United Kingdom", topic: "Search visibility",
    metric: "439%", label: "return on ad spend across Google Ads",
    steps: ["Tea searches", "Search ads", "Online orders"],
    insight: "The retailer used searches for black tea and fruit tea to reach shoppers beyond its brand name.",
    source: "uk/resources/success-stories/bird-and-blend/",
  },
  {
    brand: "BESTSELLER", market: "Netherlands & Sweden", topic: "Click costs",
    metric: "Up to 24.5%", label: "lower cost per click in the tests",
    steps: ["Order data", "Predict returns", "Adjust bidding"],
    insight: "The fashion group used predicted returns to value orders. In the Netherlands, return on ad spend rose 50%.",
    source: "us/think/ai-excellence/bestseller-ai-fashion-returns/",
  },
  {
    brand: "Tata AIG", market: "India", topic: "Search intent",
    metric: "Travel insurance", label: "Reaching new buyers through broader searches",
    steps: ["Search terms", "Broad match", "Policy sales"],
    insight: "The insurer combined broader keyword matching with value-based bidding to reach buyers missed by narrower matches.",
    source: "in/think/ai-excellence/tata-aig-ai-marketing-insurance/",
  },
];
// Third-party results published by Meta. Keep the original three CMS slots first.
export const metaStudies = [
  {
    brand: "Shield Legal", market: "Lead generation", topic: "SMS verification",
    metric: "65.6% lower", label: "cost per signed contract",
    steps: ["Lead form", "Verify phone", "Contract"],
    insight: "Shield Legal compared lead ads with and without an SMS check on phone numbers.",
    source: "shield-legal",
  },
  {
    brand: "Purdy & Figg", market: "Home care", topic: "Account structure",
    metric: "5.3% more", label: "incremental purchases",
    steps: ["Ad sets", "Consolidation", "Purchases"],
    insight: "The brand tested a simpler campaign structure against its previous setup for Black Friday.",
    source: "purdy-and-figg",
  },
  {
    brand: "ROBINMAY", market: "Taiwan", topic: "Creative testing",
    metric: "38% lower", label: "cost per purchase",
    steps: ["Usual ads", "Add Reels", "Compare costs"],
    insight: "The handbag brand compared its standard sales campaign with a version that also ran Reels.",
    source: "2-robinmay",
  },
  {
    brand: "Mango", market: "Fashion", topic: "Catalogue ads",
    metric: "65% more", label: "incremental purchases",
    steps: ["Catalogue", "Product videos", "Orders"],
    insight: "Mango added carousel and video catalogue ads to its usual mix and compared it with the original campaign.",
    source: "2-mango",
  },
  {
    brand: "Lorenzo di Pontti", market: "Chile", topic: "Audience discovery",
    metric: "30% more", label: "add-to-cart events",
    steps: ["Audience", "Fashion ads", "Add to cart"],
    insight: "The retailer used Advantage+ audience in a sales campaign to reach more fashion shoppers.",
    source: "lorenzo-di-pontti",
  },
  {
    brand: "Gain City", market: "Retail", topic: "Black Friday reminders",
    metric: "Lower cost", label: "per add to cart and per link click",
    steps: ["Opt-in", "WhatsApp offer", "Basket"],
    insight: "Gain City added WhatsApp offers for existing subscribers to its Facebook and Instagram campaign.",
    source: "gain-city-bm-success-story",
  },
  {
    brand: "Arcos Dorados", market: "Restaurants", topic: "Customer engagement",
    metric: "3× higher", label: "open rate on WhatsApp compared with email",
    steps: ["Click to chat", "Messages", "Opens"],
    insight: "The company used ads to start WhatsApp chats and followed up with personalised marketing messages.",
    source: "arcos-dorados-bm-success-story",
  },
  {
    brand: "Toshiko", market: "Indonesia & Vietnam", topic: "Regional messaging",
    metric: "93% more", label: "messages over 12 weeks",
    steps: ["Local ads", "Regional chat", "Enquiries"],
    insight: "Facebook ads connected shoppers to the WhatsApp team serving their country.",
    source: "toshiko-bm-success-story",
  },
].map(study => ({ ...study, publisher: "Meta" }));

export const studyUrl = study => study.publisher === "Meta"
  ? "https://business.facebook.com/business/success/" + study.source
  : "https://business.google.com/" + study.source;

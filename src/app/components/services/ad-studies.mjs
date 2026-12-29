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
export const studyUrl = study => "https://business.google.com/" + study.source;

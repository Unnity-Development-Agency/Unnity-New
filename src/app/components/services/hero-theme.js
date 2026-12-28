import { stacks } from "./technology-stacks.json";

const extensions = { flipkart: "png", blinkit: "png", meesho: "png", myntra: "jpg" };
export const logoPath = id => `/images/technologies/${id}.${extensions[id] || "svg"}`;

// Dark text/CTA colour, brand colour for the backdrop, secondary highlight.
const brands = {
  "flipkart-ads": ["flipkart", "#1249ba", "#2874f0", "#ffe500"],
  "amazon-ads": ["amazon", "#232f3e", "#344e67", "#ff9900"],
  "myntra-ads": ["myntra", "#b30c58", "#ff3f6c", "#ff912e"],
  "meesho-ads": ["meesho", "#690458", "#9f2089", "#ffac14"],
  "blinkit-ads": ["blinkit", "#145d32", "#139743", "#ffce21"],
  "google-ads": ["googleads", "#1552b0", "#4285f4", "#fbbc04"],
  "meta-ads": ["meta", "#064fb9", "#0866ff", "#49c8ff"],
  "linkedin-ads": ["linkedin", "#07558c", "#0a66c2", "#7ec9ec"],
  "chatgpt-ads": ["chatgpt", "#155649", "#10a37f", "#8deac8"],
  "snapchat-ads": ["snapchat", "#161618", "#555555", "#fffc00"],
  "shopify-development": ["shopify", "#245624", "#579b38", "#95bf47"],
  "woocommerce-development": ["woocommerce", "#5a288b", "#8544c4", "#cf9afb"],
  "wix-development": ["wix", "#222325", "#506887", "#ffbe19"],
  "android-development": ["android", "#075743", "#239665", "#3ddc84"],
  "ios-development": ["apple", "#243249", "#5a7190", "#8ed2ff"],
  "react-native-development": ["reactnative", "#144c68", "#1985a3", "#61dafb"],
  "threejs-development": ["threejs", "#242730", "#657089", "#a9c6ed"],
};

const groups = [
  [/^gmb-|^google-my-business|^duplicate-listing/, ["google", "#1552b0", "#4285f4", "#34a853"]],
  [/^ai-/, [null, "#5634ab", "#7955ea", "#59d9ff"]],
  [/video|generated-content/, [null, "#84214d", "#db3668", "#ffae71"]],
  [/seo|audit|indexing/, [null, "#075c61", "#158e97", "#63ddad"]],
  [/maintenance|support|monitoring|updates/, [null, "#284978", "#406fb6", "#55cfc8"]],
  [/design|creative|brand/, [null, "#7b2986", "#ad57c1", "#ff957c"]],
];

const categories = {
  "Strategy & Brand": [null, "#693a8c", "#965bb8", "#ffaf76"],
  "Performance Marketing": [null, "#184eb1", "#397af3", "#74ddae"],
  Social: [null, "#982361", "#e1306c", "#ffb438"],
  "Web & Apps": [null, "#254899", "#456bea", "#45cedb"],
};

const shops = ["flipkart", "meesho", "amazon", "myntra", "blinkit"];
const social = ["instagram", "flipkart", "meta", "meesho", "youtube", "amazon", "googleads", "myntra", "facebook", "linkedin"];

export function heroTheme({ slug, category }) {
  const [brand, ink, hue, highlight] = brands[slug] ||
    groups.find(([pattern]) => pattern.test(slug))?.[1] ||
    categories[category] || categories["Strategy & Brand"];
  const stack = stacks[slug] || [];
  let logos = [...new Set([brand, ...stack, ...social].filter(Boolean))].slice(0, 6);
  if (shops.includes(brand)) {
    // Keep the selected marketplace prominent between campaign tools.
    logos = [brand, "googleanalytics", brand, "googlesheets", brand, "looker"];
  } else if (slug === "ecommerce-checkout-audit") {
    logos = [...shops, "shopify"];
  } else if (slug === "social-media-marketing" || slug === "social-performance-combo") {
    logos = social;
  }
  return {
    style: { "--hero-ink": ink, "--hero-hue": hue, "--hero-highlight": highlight },
    mark: brand && { id: brand, src: logoPath(brand) },
    logos: logos.map(logoPath),
  };
}

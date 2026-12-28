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
  "meta-ads": ["meta", "#064fb9", "#0866ff", "#49c8ff"],
  "linkedin-ads": ["linkedin", "#07558c", "#0a66c2", "#7ec9ec"],
  "chatgpt-ads": ["chatgpt", "#155649", "#10a37f", "#8deac8"],
  "snapchat-ads": ["snapchat", "#161618", "#555555", "#fffc00"],
  "frontend-development": ["react", "#07596b", "#14afd0", "#61dafb"],
  "backend-development": ["nodejs", "#285b3b", "#438349", "#87c956"],
  "authentication-api-development": ["oauth", "#343960", "#6868a8", "#63d4c9"],
  "website-development": [null, "#373782", "#665dd7", "#63ded2"],
  "app-development": [null, "#215b6a", "#1c9aaa", "#9ed88b"],
  "ui-ux-design": ["figma", "#63369d", "#9561ea", "#ff8573"],
  "creative-communication": [null, "#812c6f", "#cd529e", "#ffb876"],
  "content-marketing": [null, "#804024", "#d07942", "#ffd27c"],
  "reputation-management": [null, "#13584c", "#259981", "#89d8c0"],
  "brand-consultation": [null, "#674080", "#9162b3", "#ffb84f"],
  "brand-identity-design": [null, "#842f56", "#d64980", "#ffa66c"],
  "social-media-marketing": [null, "#962354", "#de356e", "#ffa631"],
  "influencer-marketing": [null, "#883365", "#ce55aa", "#ff9d75"],
  "social-performance-combo": [null, "#5b368b", "#9251d0", "#ff9355"],
  "ugc-video": [null, "#87394e", "#df5c69", "#feb777"],
  "vox-pop-videos": [null, "#893622", "#ef633d", "#ffbd52"],
  "brand-generated-content": [null, "#8b2942", "#d94165", "#fbb287"],
  "video-production": [null, "#45356e", "#8057ac", "#ff9487"],
  "ai-generated-videos": [null, "#5634ab", "#7955ea", "#59d9ff"],
  "ai-chatbot-development": [null, "#185551", "#239685", "#7fdcbe"],
  "ai-powered-website-development": [null, "#473987", "#765bd1", "#5cded6"],
  "shopify-development": ["shopify", "#245624", "#579b38", "#95bf47"],
  "woocommerce-development": ["woocommerce", "#5a288b", "#8544c4", "#cf9afb"],
  "wix-development": ["wix", "#222325", "#506887", "#ffbe19"],
  "android-development": ["android", "#075743", "#239665", "#3ddc84"],
  "ios-development": ["apple", "#243249", "#5a7190", "#8ed2ff"],
  "react-native-development": ["reactnative", "#144c68", "#1985a3", "#61dafb"],
  "threejs-development": ["threejs", "#242730", "#657089", "#a9c6ed"],
};

// Match the service itself, not every stack that happens to use Analytics.
const googleServices = [
  [/^google-ads$/, "googleads", ["google", "youtube", "googleanalytics", "googletagmanager", "googlemarketingplatform"]],
  [/^gmb-|^google-my-business|^duplicate-listing|^local-seo/, "google", ["googleanalytics", "googlesearchconsole", "googleads", "googlesheets", "chrome"]],
  [/^analytics-conversion/, "googleanalytics", ["googletagmanager", "google", "looker", "googleads", "googlesheets"]],
  [/^website-speed-|^website-performance-/, "pagespeedinsights", ["chrome", "google", "googlesearchconsole", "googleanalytics", "googlecloud"]],
  [/^seo-optimization|^technical-seo-|^ongoing-seo-|^content-structured-data/, "googlesearchconsole", ["google", "googleanalytics", "pagespeedinsights", "chrome", "googlesheets"]],
];

const groups = [
  [/security|hosting-domain/, [null, "#284657", "#378593", "#57d4ae", ["cloudflare", "nginx", "linux", "amazonwebservices"]]],
  [/forms-conversion/, [null, "#804313", "#e7861a", "#ffc74d", ["googleanalytics", "googletagmanager", "looker", "hotjar"]]],
  [/ecommerce-checkout/, [null, "#415e20", "#76a63c", "#ffd265"]],
  [/mobile-responsive|accessibility/, [null, "#533982", "#865bc2", "#63d5ce", ["chrome", "figma", "playwright"]]],
  [/geo-ai-search/, [null, "#453b86", "#8164da", "#5cbfcd", ["perplexity", "gemini", "openai"]]],
  [/backup|uptime|bug-fixes/, [null, "#14515d", "#318997", "#6ed4bb", ["sentry", "grafana", "github", "docker"]]],
  [/plugin-maintenance|product-updates/, [null, "#355170", "#4789af", "#75d9c4", ["wordpress", "woocommerce", "github"]]],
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
  const google = googleServices.find(([pattern]) => pattern.test(slug));
  const googlePalette = google && [google[1], "#1558bc", "#4285f4", "#fbbc04", google[2]];
  const [brand, ink, hue, highlight, tools = []] = googlePalette || brands[slug] ||
    groups.find(([pattern]) => pattern.test(slug))?.[1] ||
    categories[category] || categories["Strategy & Brand"];
  const stack = stacks[slug] || [];
  let logos = [...new Set([brand, ...tools, ...stack, ...social].filter(Boolean))].slice(0, 6);
  if (shops.includes(brand)) {
    // Keep the selected marketplace prominent between campaign tools.
    logos = [brand, "googleanalytics", brand, "googlesheets", brand, "looker"];
  } else if (slug === "ecommerce-checkout-audit") {
    logos = [...shops, "shopify"];
  } else if (slug === "social-media-marketing" || slug === "social-performance-combo") {
    logos = social;
  }
  return {
    slug,
    family: google ? "google" : undefined,
    style: { "--hero-ink": ink, "--hero-hue": hue, "--hero-highlight": highlight },
    mark: brand && { id: brand, src: logoPath(brand) },
    logos: logos.map(logoPath),
  };
}

export const serviceLogos = {
  "google-my-business-audit": "google",
  "website-audit": "googlesearchconsole",
  "website-maintenance": "wordpress",
  "creative-communication": "canva",
  "content-marketing": "wordpress",
  "reputation-management": "google",
  "brand-consultation": "figma",
  "brand-identity-design": "figma",
  "ai-generated-videos": "davinciresolve",
  "google-ads": "googleads",
  "meta-ads": "meta",
  "linkedin-ads": "linkedin",
  "amazon-ads": "amazon",
  "flipkart-ads": "flipkart",
  "blinkit-ads": "blinkit",
  "myntra-ads": "myntra",
  "meesho-ads": "meesho",
  "chatgpt-ads": "openai",
  "snapchat-ads": "snapchat",
  "seo-optimization": "googlesearchconsole",
  "social-media-marketing": "instagram",
  "influencer-marketing": "youtube",
  "ugc-video": "instagram",
  "vox-pop-videos": "youtube",
  "brand-generated-content": "figma",
  "social-performance-combo": "meta",
  "video-production": "davinciresolve",
  "website-development": "nextjs",
  "react-native-development": "react",
  "ios-development": "apple",
  "android-development": "android",
  "app-development": "react",
  "ui-ux-design": "figma",
  "frontend-development": "react",
  "backend-development": "nodejs",
  "authentication-api-development": "firebase",
  "threejs-development": "threejs",
  "shopify-development": "shopify",
  "woocommerce-development": "woocommerce",
  "wix-development": "wix",
  "ai-chatbot-development": "openai",
  "ai-powered-website-development": "python",
};

// Match the local artwork. Keep a darker ink for small text on white.
const accents = {
  amazon: "#ff9900", blender: "#e87d0d", blinkit: "#f8cb46", canva: "#00c4cc",
  davinciresolve: "#233a51", docker: "#00aada", figma: "#a259ff", firebase: "#ffa000",
  flipkart: "#2874f0", google: "#4285f4", googleads: "#4285f4", googleanalytics: "#e37400",
  googlesearchconsole: "#458cf5", instagram: "#ff0069", linkedin: "#0a66c2", meesho: "#5c073d",
  meta: "#0467df", myntra: "#ff3f6c", nextjs: "#000000", nodejs: "#52a044",
  openai: "#412991", python: "#306998", react: "#61dafb", shopify: "#7ab55c",
  snapchat: "#fffc00", threejs: "#000000", typescript: "#007acc", wix: "#0c6efc",
  woocommerce: "#7f54b3", wordpress: "#337ba2", youtube: "#ff0000", unnity: "#110c32",
};

export function logoTheme({ service, brand = serviceLogos[service] }) {
  const color = accents[brand];
  if (!color) return undefined;
  return {
    "--brand-accent": color,
    "--expertise-ink": "color-mix(in srgb, var(--brand-accent) 54%, #100c21)",
    "--expertise-tint": "color-mix(in srgb, var(--brand-accent) 17%, white)",
  };
}

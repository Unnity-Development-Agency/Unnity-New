import catalogue from "./service-catalogue.json" with { type: "json" };
import { targetsIndia } from "./market-availability.mjs";

// Only service phrases, never generic words such as "design", "ads" or "Google".
const aliases = {
  "creative-communication": ["creative advertising agency", "graphic design"],
  "brand-consultation": ["brand strategy", "brand consulting"],
  "brand-identity-design": ["brand identity design", "logo design", "brand identity"],
  "content-marketing": ["content writing services", "content marketing agency"],
  "ai-generated-videos": ["AI video production", "AI-generated videos", "AI ad films"],
  "google-ads": ["Google Ads", "Google Ads management services", "Google Ads management", "PPC advertising agency", "PPC management"],
  "meta-ads": ["Facebook Ads", "Instagram Ads", "Instagram Ads agency", "Facebook advertising agency", "Facebook and Instagram advertising", "Meta advertising"],
  "linkedin-ads": ["LinkedIn advertising", "LinkedIn lead generation"],
  "amazon-ads": ["Amazon PPC", "Amazon PPC agency"],
  "blinkit-ads": ["Blinkit advertising"],
  "seo-optimization": ["SEO", "SEO services", "search engine optimisation", "search engine optimization"],
  "social-media-marketing": ["social media management", "social media marketing agency"],
  "social-performance-combo": ["performance marketing", "performance marketing company", "performance marketing agency"],
  "ugc-video": ["UGC videos", "UGC video production", "UGC video ads"],
  "vox-pop-videos": ["vox pop video"],
  "brand-generated-content": ["branded content", "brand generated content"],
  "video-production": ["corporate video production"],
  "website-development": ["web development", "website design", "ecommerce website development"],
  "app-development": ["mobile app development", "mobile apps"],
  "react-native-development": ["React Native app development", "React Native"],
  "android-development": ["Android app development"],
  "ios-development": ["iOS app development"],
  "authentication-api-development": ["API development"],
  "threejs-development": ["Three.js development", "Three.js product viewer"],
  "shopify-development": ["Shopify developer", "Shopify developers", "Shopify store development"],
  "woocommerce-development": ["WooCommerce developers"],
  "wix-development": ["Wix website design"],
  "ai-powered-website-development": ["AI website development"],
  "google-my-business-audit": ["Google Business Profile audit", "Google Business Profile", "Google My Business"],
  "gmb-suspension-recovery": ["Google Business Profile reinstatement", "Google Business Profile suspension"],
  "gmb-account-restriction-fix": ["Google account restrictions"],
  "gmb-verification-fix": ["Google video verification", "Google Business Profile verification"],
  "gmb-listing-not-showing": ["business missing from Google Maps"],
  "duplicate-listing-ownership-fix": ["Google listing ownership", "duplicate Google listings"],
  "gmb-rejected-updates-fix": ["Google Business Profile edits"],
  "website-speed-core-web-vitals-audit": ["Core Web Vitals audit", "website speed audit"],
  "mobile-responsive-website-audit": ["mobile website audit"],
  "technical-seo-indexing-audit": ["technical SEO", "technical SEO audit"],
  "broken-links-redirect-audit": ["redirect audit", "broken link audit"],
  "website-security-ssl-audit": ["website security audit", "SSL audit"],
  "website-forms-conversion-audit": ["lead form conversion audit", "conversion audit"],
  "analytics-conversion-tracking-audit": ["GA4 conversion tracking audit", "conversion tracking audit", "conversion tracking"],
  "local-seo-location-pages-audit": ["local SEO", "local SEO services", "local SEO audit"],
  "geo-ai-search-visibility-audit": ["AI search visibility", "GEO audit", "AI search visibility audit", "GEO"],
  "content-structured-data-audit": ["structured data audit", "schema markup"],
  "ecommerce-checkout-audit": ["ecommerce checkout audit", "checkout audit"],
  "website-updates-plugin-maintenance": ["WordPress maintenance", "plugin maintenance"],
  "website-backup-restore-support": ["website backup and restore", "website backups"],
  "website-bug-fixes-technical-support": ["website bug fixes"],
  "website-uptime-error-monitoring": ["website uptime monitoring", "uptime monitoring"],
  "website-content-product-updates": ["website content updates"],
  "website-performance-maintenance": ["website speed optimisation", "website speed optimization"],
  "ongoing-seo-geo-maintenance": ["ongoing SEO and GEO services"],
  "hosting-domain-ssl-support": ["SSL support", "domain renewals"],
};

const phrases = new Map();
for (const { name, slug } of catalogue) {
  for (const phrase of [name, ...(aliases[slug] || [])]) phrases.set(phrase.toLowerCase(), slug);
}
const alternatives = [...phrases.keys()].sort((a, b) => b.length - a.length)
  .map(value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const pattern = new RegExp("\\b(?:" + alternatives.join("|") + ")\\b", "gi");

export function serviceMentions(text, { slug, country } = {}) {
  const seen = new Set();
  const matches = [];
  for (const match of text.matchAll(pattern)) {
    if (match[0].toLowerCase() === "geo" && text[match.index + 3] === "-") continue;
    const target = phrases.get(match[0].toLowerCase());
    if (target === slug || seen.has(target) || targetsIndia(target, country)) continue;
    matches.push({ index: match.index, label: match[0], slug: target });
    seen.add(target);
  }
  return matches;
}

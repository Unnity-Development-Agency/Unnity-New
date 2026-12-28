import catalogue from "./service-catalogue.json" with { type: "json" };
import countries from "./countries.json" with { type: "json" };
import { marketReady } from "./market-plan.mjs";

// A service can participate in more than one buying journey.
const journeys = [
  "google-ads analytics-conversion-tracking-audit website-forms-conversion-audit seo-optimization",
  "meta-ads ugc-video social-performance-combo snapchat-ads",
  "linkedin-ads content-marketing website-development",
  "amazon-ads flipkart-ads meesho-ads myntra-ads blinkit-ads ecommerce-checkout-audit shopify-development",
  "creative-communication brand-consultation brand-identity-design brand-generated-content",
  "ai-generated-videos video-production ugc-video vox-pop-videos",
  "influencer-marketing social-media-marketing social-performance-combo reputation-management",
  "chatgpt-ads geo-ai-search-visibility-audit content-structured-data-audit seo-optimization",
  "seo-optimization technical-seo-indexing-audit local-seo-location-pages-audit google-my-business-audit",
  "website-development ui-ux-design frontend-development backend-development",
  "app-development react-native-development ios-development android-development",
  "authentication-api-development backend-development app-development",
  "threejs-development frontend-development ui-ux-design",
  "shopify-development woocommerce-development ecommerce-checkout-audit website-development",
  "wix-development website-development website-maintenance",
  "ai-chatbot-development ai-powered-website-development backend-development",
  "google-my-business-audit gmb-suspension-recovery gmb-account-restriction-fix gmb-verification-fix",
  "gmb-listing-not-showing google-my-business-audit duplicate-listing-ownership-fix gmb-rejected-updates-fix",
  "website-audit website-speed-core-web-vitals-audit mobile-responsive-website-audit website-accessibility-audit",
  "broken-links-redirect-audit technical-seo-indexing-audit website-audit",
  "website-security-ssl-audit website-security-maintenance hosting-domain-ssl-support",
  "website-maintenance website-updates-plugin-maintenance website-backup-restore-support",
  "website-bug-fixes-technical-support website-uptime-error-monitoring website-maintenance",
  "website-content-product-updates website-maintenance ecommerce-checkout-audit",
  "website-performance-maintenance website-speed-core-web-vitals-audit website-maintenance",
  "ongoing-seo-geo-maintenance geo-ai-search-visibility-audit seo-optimization",
].map(group => group.split(" "));

const regions = {
  india: ["Delhi|Noida|Gurugram|Faridabad", "Lucknow|Noida"],
  "united-states": ["Austin|Dallas|Houston", "Raleigh|Durham|Charlotte", "Tampa|Orlando|Miami", "Denver|Boulder", "Seattle|Portland", "Nashville|Atlanta", "Detroit|Columbus", "Phoenix|Irvine", "Boston|Durham"],
  australia: ["Sydney|Wollongong|Newcastle|Canberra", "Melbourne|Geelong|Ballarat|Bendigo", "Brisbane|Gold Coast|Sunshine Coast|Toowoomba", "Townsville|Cairns|Mackay", "Hobart|Launceston", "Adelaide|Perth|Darwin"],
  singapore: ["One-North|Buona Vista|Queenstown|Clementi", "Marina Bay|Raffles Place|Tanjong Pagar|Orchard", "Punggol|Seletar|Ang Mo Kio|Bishan|Toa Payoh", "Woodlands|Ang Mo Kio", "Tai Seng|Tampines|Pasir Ris|Changi", "Jurong East|Tuas"],
  "united-arab-emirates": ["Dubai|Jebel Ali|Sharjah", "Sharjah|Ajman|Umm Al Quwain|Ras Al Khaimah", "Abu Dhabi|Al Ain|Madinat Zayed|Ruwais", "Fujairah|Kalba|Khor Fakkan|Dibba Al Fujairah", "Al Dhaid|Sharjah"],
  "united-kingdom": ["London|Reading|Slough|Guildford", "Brighton|Southampton", "Manchester|Salford|Liverpool", "Edinburgh|Glasgow|Aberdeen", "Birmingham|Coventry|Leicester|Nottingham", "Cambridge|Milton Keynes|Oxford", "Bristol|Cardiff", "Newcastle|Leeds|Sheffield", "Belfast|Glasgow"],
};

export function marketLinks(slug, city, market) {
  const { key } = market;
  const country = key === "india" ? undefined : key;
  const available = (place, service, region) => marketReady(place, service, region === "india" ? undefined : region);
  const related = [...new Set(journeys.filter(group => group.includes(slug)).flat())]
    .filter(item => item !== slug && available(city, item, country))
    .map(item => catalogue.find(entry => entry.slug === item)).filter(Boolean).slice(0, 3);
  const group = regions[key].map(row => row.split("|")).find(row => row.includes(city));
  const places = group.filter(place => place !== city && available(place, slug, key))
    .map(place => ({ city: place, country }));
  const destinations = [{ slug: "india", name: "India", cities: ["Delhi", "Noida", "Gurugram", "Faridabad", "Lucknow"] }, ...countries]
    .filter(item => item.slug !== key && available(item.cities[0], slug, item.slug))
    .map(item => ({
      name: item.slug === "united-arab-emirates" ? "UAE" : item.name,
      country: item.slug === "india" ? undefined : item.slug,
      cities: item.cities.filter(place => available(place, slug, item.slug)),
    }));
  return { slug, current: countries.find(item=>item.slug===key)?.name || "India", related, places, destinations };
}

export function footerNavigation(slug, city = "Delhi", country) {
  if (!marketReady(city, slug, country)) return;
  return marketLinks(slug, city, { key: country || "india" });
}

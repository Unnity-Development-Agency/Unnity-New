import { site } from "../../site";

const topics = {
  "lawn-mowers": ["Lawn Mower Dealers", "Reach local lawn mower buyers with dealer SEO, Google Ads and comparison pages for cutting widths, power options and lawn sizes."],
  apparel: ["Clothing & Fashion Stores", "Attract shoppers to your clothing store with local SEO, Google Maps listing updates, social media marketing and ads for new fashion collections."],
  "home-furnishing": ["Home Furnishing Brands", "Showcase curtains, cushions and fabrics with product photography, shopping ads and ecommerce SEO for home furnishing collections."],
  "home-furniture": ["Furniture Stores", "Connect furniture shoppers with your showroom through local SEO, product comparisons and ads for in-store and online collections."],
  "home-improvement": ["Home Improvement Companies", "Reach homeowners planning renovations with local search ads, project galleries and quote forms tailored to home improvement services."],
  "office-furniture": ["Office Furniture Suppliers", "Generate office furniture enquiries with B2B search campaigns, workspace case studies and product catalogues for procurement teams."],
  "dentist-dental-equipment": ["Dentists & Dental Suppliers", "Reach patients with local SEO for dental clinics and connect dental equipment buyers with product demos through targeted search campaigns."],
  dermatologist: ["Dermatology Clinics", "Help people find your dermatology clinic with local SEO, Google Business Profile updates, clear service pages and mobile booking forms."],
  fmcg: ["FMCG Brands", "Build product visibility with FMCG marketplace advertising, creator videos and product listing optimisation for first-time and repeat shoppers."],
  "kitchen-appliances": ["Kitchen Appliance Brands", "Connect appliance shoppers with model comparisons, cooking demonstrations and shopping campaigns that link to retailers."],
  "room-freshness-diffusers": ["Home Fragrance Brands", "Market room fresheners, diffusers and refills with ecommerce SEO, scent guides and short product demonstrations."],
  "book-publishing-house": ["Book Publishers", "Reach readers with book launch campaigns, author videos, sample chapters and landing pages for print, ebook and audiobook editions."],
  fitness: ["Gyms & Fitness Studios", "Promote gym memberships and trial classes with local SEO, trainer videos and social media ads linked to your studio timetable."],
  "b2b-apparel-sourcing-platform": ["Apparel Sourcing Platforms", "Reach fashion buyers with B2B apparel marketing, LinkedIn ads and supplier profiles that lead to fabric and garment sample requests."],
  "study-abroad": ["Study Abroad Consultants", "Reach students researching university courses with destination SEO, intake campaigns and landing pages for counselling appointments."],
  "b2b-shipping-automation-solution": ["Shipping Software", "Reach ecommerce operations teams with shipping software SEO, integration guides and B2B campaigns for product demos."],
  hotels: ["Hotels & Resorts", "Reach travellers with local hotel SEO, destination campaigns and mobile booking pages that support direct hotel reservations."],
  "pet-industry": ["Pet Brands", "Help owners discover pet products with shopping campaigns, creator demonstrations and search-friendly sizing and product guides."],
  telecom: ["Telecom & eSIM Brands", "Reach travellers comparing SIM and eSIM plans with destination search campaigns, coverage guides and mobile activation pages."],
  "music-distribution-platform": ["Music Distributors", "Introduce music distribution platforms to independent artists with release guides, creator videos and campaigns for first-time uploads."],
  architecture: ["Architecture Firms", "Attract project enquiries with architectural portfolio SEO, local search campaigns and consultation forms for residential and commercial clients."],
  law: ["Law Firms", "Make legal resources easier to find with practice area SEO, clear service descriptions and accessible contact pages for law firms."],
  cabs: ["Cab & Taxi Services", "Reach passengers searching for local taxis and airport transfers with route pages, local SEO and mobile cab booking forms."],
  jewellery: ["Jewellery Stores", "Showcase jewellery collections with local SEO, close-up product videos and social advertising linked to store appointments."],
  "mens-belts-wallets": ["Men’s Accessories", "Promote men’s belts and wallets with ecommerce SEO, product videos, sizing guides and shopping campaigns for gift buyers."],
  drones: ["Drone Suppliers", "Connect drone buyers with model comparisons, flight demonstrations and technical search campaigns for equipment and training enquiries."],
  "wedding-matrimonial": ["Matrimonial Services", "Reach couples and families with local SEO for wedding and matrimonial services, service guides and registration campaigns."],
  "solar-lights": ["Solar Lighting Brands", "Reach solar light buyers through shopping ads, night-time product demonstrations and search pages for garden and outdoor lighting."],
  candles: ["Candle Brands", "Showcase scented candles and gift sets with seasonal shopping ads, fragrance guides and social media content for gifting occasions."],
  beauty: ["Beauty Brands", "Connect beauty tutorials to product discovery with creator campaigns, shade guides and mobile shopping pages for cosmetics."],
  "entertainment-celebrations": ["Celebration Venues", "Promote party venues with local search ads, venue tours and package comparisons linked to event availability and group bookings."],
  steel: ["Steel Suppliers", "Reach industrial steel buyers through technical SEO, grade and dimension pages and B2B campaigns for quotation requests."],
  it: ["IT Companies", "Reach technology buyers with technical SEO, software case studies, integration guides and B2B campaigns for product demonstrations."],
  "space-saving": ["Space-Saving Furniture", "Show how folding furniture fits into smaller rooms with product videos, dimension guides and shopping ads for compact homes."],
};

export function industryAudience(slug) {
  return topics[slug][0].replace(/\b[A-Z][a-z]+/g, word => word.toLowerCase()).replaceAll("&", "and");
}

export function industryMetadata(slug) {
  const [audience, description] = topics[slug];
  const title = "Digital Marketing for " + audience;
  const path = "/industry/" + slug;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, siteName: site.name, url: path, type: "website" },
    twitter: { title, description, card: "summary_large_image" },
  };
}

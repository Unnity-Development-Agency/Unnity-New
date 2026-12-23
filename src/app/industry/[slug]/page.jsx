import { Suspense } from "react";
import { notFound } from "next/navigation";
import { industries } from "../industries";
import { markets } from "../../components/services/preferences";
import { marketing } from "./marketing";
import { industryAudience, industryMetadata } from "./search";
import IndustryServices from "./IndustryServices";
import ProjectSpotlight from "./ProjectSpotlight";
import portfolio from "../projects.json";
import HowWeWork from "../../components/HowWeWork";
import "../../home-refresh.css";
import MarketingSection from "./MarketingSection";
import Earth from "./Earth";
import Actions, { Counters } from "./Actions";
import "./industry.css";

const messages = {
  "lawn-mowers": "Help gardeners compare cutting widths, power options and prices with product guides, search ads and local dealer pages.",
  apparel: "Bring new collections to shoppers through social campaigns, then make it easy to choose a fit and check out on mobile.",
  "home-furnishing": "Show how fabrics, colours and textures look in real rooms with styled product pages, short videos and shopping ads.",
  "home-furniture": "Help shoppers compare sizes, materials and finishes online before they visit a showroom or order for delivery.",
  "home-improvement": "Turn renovation searches into enquiries with project galleries, local search campaigns and clear quote forms.",
  "office-furniture": "Reach procurement teams with workspace case studies, searchable catalogues and simple bulk enquiry forms.",
  "dentist-dental-equipment": "Help patients find a nearby clinic and help practices compare equipment through local search, treatment pages and product demos.",
  dermatologist: "Help people find your clinic, understand the services you offer and book a consultation from their phone.",
  fmcg: "Put your products in front of shoppers through marketplace ads, creator videos and product pages built for repeat purchases.",
  "kitchen-appliances": "Show appliances in action with comparison pages, recipe videos and shopping campaigns that connect buyers with retailers.",
  "room-freshness-diffusers": "Help customers choose a scent for each space with fragrance guides, product videos and refill reminders.",
  "book-publishing-house": "Introduce readers to new authors with launch campaigns, sample chapters and clear links to buy each edition.",
  fitness: "Reach potential members near your studio with trainer videos, local search campaigns and easy trial bookings.",
  "b2b-apparel-sourcing-platform": "Connect fashion buyers with manufacturers through supplier profiles, LinkedIn campaigns and sample requests.",
  "study-abroad": "Guide students from course searches to counselling appointments with destination pages and intake campaigns.",
  "b2b-shipping-automation-solution": "Reach ecommerce teams comparing shipping tools with integration guides, search ads and product demo campaigns.",
  hotels: "Turn destination searches into direct bookings with local SEO, room photography and a mobile reservation flow.",
  "pet-industry": "Help pet owners discover the right products with care guides, creator demos and shopping campaigns.",
  telecom: "Help travellers compare coverage, data plans and activation steps before they choose a SIM or eSIM.",
  "music-distribution-platform": "Reach independent artists with release guides, creator campaigns and a clear path to uploading their first track.",
  architecture: "Show prospective clients the projects most relevant to their brief with portfolio pages, local SEO and consultation forms.",
  law: "Connect people searching for legal guidance with relevant practice pages, educational content and enquiry forms.",
  cabs: "Make routes, fares and pickup options easy to find through local search campaigns and mobile bookings.",
  jewellery: "Help shoppers explore collections with close-up videos, occasion guides and private viewing appointments.",
  "mens-belts-wallets": "Show the details buyers look for with fit guides, leather care content and shopping ads for gifting occasions.",
  drones: "Reach buyers researching aerial equipment with flight demos, specification comparisons and training enquiries.",
  "wedding-matrimonial": "Help couples and families explore your services through local search, real stories and simple registration forms.",
  "solar-lights": "Help buyers compare brightness, battery life and installation options with product demos and shopping ads.",
  candles: "Introduce scent collections through styling videos, seasonal gifting campaigns and easy-to-shop bundles.",
  beauty: "Help shoppers discover products through creator tutorials, ingredient guides and mobile storefronts.",
  "entertainment-celebrations": "Turn celebration ideas into bookings with venue tours, local search ads and clear package comparisons.",
  steel: "Reach industrial buyers searching for specific grades and dimensions with technical product pages and quotation forms.",
  it: "Show decision makers how your software solves their problems with case studies, technical SEO and demo campaigns.",
  "space-saving": "Show how a product fits into a smaller room with before-and-after videos, dimension guides and shopping ads.",
};

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

async function getIndustry(params) {
  const { slug } = await params;
  const industry = industries.find(item => item.slug === slug);
  if (!industry) notFound();
  return industry;
}

export async function generateMetadata({ params }) {
  const { slug } = await getIndustry(params);
  return industryMetadata(slug);
}

const stats = [
  [industries.length, "Industries"],
  [70, "Services", "+"],
  [markets.length, "Countries"],
];

export default function IndustryPage({ params }) {
  return (
    <Suspense fallback={<main className="industry-hero" aria-busy="true" />}>
      <IndustryContent params={params} />
    </Suspense>
  );
}

async function IndustryContent({ params }) {
  const { title, slug } = await getIndustry(params);
  const { project, fallback } = portfolio.industries[slug];
  return (
    <main id="main-content">
      <div className="industry-hero">
        <div className="industry-layout">
          <div className="industry-copy">
            <h1>Digital marketing for <span>{title}</span></h1>
            <p>{messages[slug]}</p>
            <Actions />
            <Counters stats={stats} />
          </div>
          <Earth key={slug} industry={title} />
        </div>
      </div>
      <MarketingSection key={slug} content={marketing[slug]} />
      <IndustryServices title={title} audience={industryAudience(slug)} />
      <div className="home-page">
        <HowWeWork />
      </div>
      <ProjectSpotlight key={`project-${slug}`} work={portfolio.projects[project ?? fallback]} industry={project ? title : null} />
    </main>
  );
}

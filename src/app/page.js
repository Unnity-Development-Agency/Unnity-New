import { site } from "./site";
import GatewayExperience from "./components/services/GatewayExperience";
import Services from "./components/services/Services";
import GrowthStories from "./components/GrowthStories";
import LegacyHero from "./components/LegacyHero";
import AboutUnnity from "./components/AboutUnnity";
import Showcase from "./components/showcase/Showcase";
import HowWeWork from "./components/HowWeWork";
import ClientsSay from "./components/ClientSays";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import SeoContent from "./components/SeoContent";
import HomeMotion from "./components/HomeMotion";
import "./home-refresh.css";

export default function Home() {
  return (
    <main id="main-content" className="home-page" tabIndex={-1}>
      <HomeMotion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            description: site.description,
            ...(site.url
              ? { url: site.url, "@id": `${site.url}/#organization` }
              : {}),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <GatewayExperience introduction={<AboutUnnity />} services={<Services />}>
        <LegacyHero />
      </GatewayExperience>
      <Showcase />
      {/* <GrowthStories /> */}
      <HowWeWork />
      <ClientsSay />
      <FAQ />
      <SeoContent />
      <Footer />
    </main>
  );
}

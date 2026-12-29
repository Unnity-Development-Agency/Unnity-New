import PageSchema from "@/app/components/PageSchema";
import { managed } from "@/lib/seo";
import { site } from "./site";
import GatewayExperience from "./components/services/GatewayExperience";
import Services from "./components/services/Services";
import GrowthStories from "./components/GrowthStories";
import LegacyHero from "./components/LegacyHero";
import AboutUnnity from "./components/AboutUnnity";
import TrustedBrands from "./components/TrustedBrands";
import Showcase from "./components/showcase/Showcase";
import HowWeWork from "./components/HowWeWork";
import ClientsSay from "./components/ClientSays";
import MeetTeam from "./components/MeetTeam";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import SeoContent from "./components/SeoContent";
import "./home-refresh.css";

export const metadata = managed("/", { title: { absolute: site.title }, description: site.description, openGraph: { title: site.title, siteName: site.name, type: "website" } });

export default function Home() {
  return (
    <main id="main-content" className="home-page" tabIndex={-1}>
      <GatewayExperience
        introduction={<><AboutUnnity /><TrustedBrands /></>}
        services={<Services />}
      >
        <LegacyHero />
      </GatewayExperience>
      <Showcase />
      {/* <GrowthStories /> */}
      <HowWeWork />
      <ClientsSay />
      <MeetTeam />
      <FAQ />
      <SeoContent />
      <PageSchema path="/" />
      <Footer />
    </main>
  );
}

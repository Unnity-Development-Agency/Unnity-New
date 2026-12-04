// import LegacyHero from "./components/LegacyHero";
import ParticleHero from "./components/ParticleHero";
import { site } from "./site";
import GatewayExperience from "./components/services/GatewayExperience";
import Services from "./components/services/Services";
import TrustedBrands from "./components/TrustedBrands";
import AgencyStats from "./components/AgencyStats";
import ResultsShowcase from "./components/ResultsShowcase";
import GrowthStories from "./components/GrowthStories";
import LegacyHero from "./components/LegacyHero";

// Placeholder content: replace with your final headline, description and CTA.
export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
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
      <GatewayExperience services={<Services />}>
        {/* Original hero preserved: uncomment its import and render to restore. */}
        <LegacyHero />
        {/* <ParticleHero /> */}
      </GatewayExperience>
      <TrustedBrands>
        <AgencyStats />
      </TrustedBrands>
      <ResultsShowcase />
      <GrowthStories />
      {/* <section className="project-invitation" aria-labelledby="project-heading">
        <div>
          <p>Your ambition. Our next conversation.</p>
          <h2 id="project-heading">
            Let’s make your
            <br />
            next chapter count.
          </h2>
        </div>
        <a href="https://calendly.com/sayam-unnity/30min">
          Start a conversation <ArrowUpRight size={22} />
        </a>
      </section> */}
    </main>
  );
}

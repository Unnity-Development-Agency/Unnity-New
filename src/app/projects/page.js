import { managed } from "@/lib/seo";
import Footer from "../components/Footer";
import Showcase from "../components/showcase/Showcase";
import "../home-refresh.css";

export const metadata = managed("/projects", {
  title: "Website Design & Ecommerce Projects",
  description: "Explore Unnity Media’s web design portfolio from New Delhi, including online stores, hotel booking websites, clinic websites and publishing platforms.",
});

export default function ProjectsPage() {
  return (
    <main id="main-content" className="home-page projects-page" tabIndex={-1}>
      <h1 className="sr-only">Website design and ecommerce projects by Unnity Media</h1>
      <Showcase cardsOnly />
      <Footer />
    </main>
  );
}

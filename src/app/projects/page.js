import { managed } from "@/lib/seo";
import Footer from "../components/Footer";
import Showcase from "../components/showcase/Showcase";
import "../home-refresh.css";

export const metadata = managed("/projects", {
  title: "Projects",
  description: "Explore Unnity Media’s websites, brand stories and marketing campaigns.",
});

export default function ProjectsPage() {
  return (
    <main id="main-content" className="home-page projects-page" tabIndex={-1}>
      <h1 className="sr-only">Projects</h1>
      <Showcase cardsOnly />
      <Footer />
    </main>
  );
}

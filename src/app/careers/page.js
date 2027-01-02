import { managed } from "@/lib/seo";
import Footer from "../components/Footer";
import OpenRoles from "./OpenRoles";
import { Mail } from "lucide-react";
import "./careers.css";

const careersEmail = "akansha@unnity.in";

export const metadata = managed("/careers", {
  title: "Careers",
  description: "Explore open roles in marketing, design, video, development and HR at Unnity Media.",
});

export default function CareersPage() {
  return (
    <>
      <main id="main-content" className="careers" tabIndex={-1}>
        <OpenRoles email={careersEmail} />
        <aside className="career-note" aria-label="Application instructions">
          <h2>How to apply</h2>
          <p>Choose a role to open an email draft. Attach your CV and share a project you worked on.</p>
          <a href={`mailto:${careersEmail}`}><Mail size={16} aria-hidden="true" />{careersEmail}</a>
        </aside>
      </main>
      <Footer />
    </>
  );
}

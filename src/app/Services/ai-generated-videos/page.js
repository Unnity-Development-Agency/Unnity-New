import { managed } from "@/lib/seo";
import FilmPage from "./FilmPage";
import { site } from "../../site";
const description = "AI video production in Delhi NCR for brand commercials, product films, social ads and multilingual videos. Written, directed and produced by Unnity Media.";
export const metadata = managed("/services/ai-generated-videos", {
  title: "AI Video Production & Ad Films in Delhi NCR",
  description,
  ...(site.url ? { alternates: { canonical: "/services/ai-generated-videos" } } : {}),
  openGraph: { title: "AI Video Production & AI Ad Films | Unnity Media", description, type: "website", ...(site.url ? { url: site.url + "/services/ai-generated-videos" } : {}) },
  twitter: { card: "summary_large_image", title: "AI Video Production & AI Ad Films", description },
});

export default function Page() { return <FilmPage description={description} />; }

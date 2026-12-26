import { site } from "../../site";

import { topics } from "./topics.mjs";
export { industryAudience } from "./topics.mjs";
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

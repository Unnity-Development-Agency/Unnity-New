import { site } from "../../site";

import { topics } from "./topics.mjs";
export { industryAudience } from "./topics.mjs";
export function industryMetadata(slug) {
  const [, description, title] = topics[slug];
  const path = "/industry/" + slug;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, siteName: site.name, url: path, type: "website" },
    twitter: { title, description, card: "summary_large_image" },
  };
}

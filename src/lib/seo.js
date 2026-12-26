import data from "./published.json";
import { site } from "../app/site";
import { publicPath } from "./routes";

export function managed(path, base) {
  const url = publicPath(path);
  const edit = data.seo[path] || {};
  const title = edit.title || base.title;
  const socialBase = title.absolute || title;
  const description = edit.description || base.description;
  const index = !site.noindex && (edit.index ?? base.robots?.index ?? true);
  const follow = edit.follow ?? base.robots?.follow ?? true;
  const robots = {
    index,follow,
    ...(edit.noTranslate ? {notranslate:true} : {}),
    ...(edit.noImageIndex ? {noimageindex:true} : {}),
    ...(edit.snippetLimit != null ? {"max-snippet":edit.snippetLimit} : {}),
    ...(edit.videoPreview != null ? {"max-video-preview":edit.videoPreview} : {}),
    ...(edit.imagePreview ? {"max-image-preview":edit.imagePreview} : {}),
  };
  const social = {
    ...(edit.socialTitle || edit.title ? { title: edit.socialTitle || title } : {}),
    ...(edit.socialDescription || edit.description ? { description: edit.socialDescription || description } : {}),
    ...(edit.image ? { images: [{url:edit.image,alt:edit.imageAlt || socialBase}] } : {}),
  };
  return {
    ...base, title, description,
    ...(edit.keywords ? { keywords: edit.keywords } : {}),
    alternates: { ...base.alternates, canonical: edit.canonical || url },
    robots: { ...robots, googleBot: { "max-image-preview":"large", ...base.robots?.googleBot, ...robots } },
    openGraph: { title: socialBase, description, images:[site.url+"/opengraph-image"], ...base.openGraph, ...social, url },
    twitter: { title: socialBase, description, images:[site.url+"/opengraph-image"], ...base.twitter, ...social, card:edit.card || base.twitter?.card || "summary_large_image" },
  };
}


import { parse } from "node-html-parser";
import { isDeepStrictEqual } from "node:util";
import { site } from "../../../src/app/site.js";
import { schemaSource } from "../../../src/lib/schema-source.mjs";
import { buildSchema, checkSchema, normalize } from "../../../src/lib/schema.mjs";
import { localFaqs, localize } from "../../../src/app/components/services/localize.mjs";
import { routeMap } from "../../../src/lib/paths.mjs";
import { catalog, sources } from "./catalog.js";

export function sourceFor(state,path) {
  const {markets,locations,rows} = catalog(state);
  const {publicPath} = routeMap(state.routes,markets.map(m=>m.slug));
  const common = {site,pages:state.pages,path,publicPath};
  if (!path.startsWith("/services")) {
    if (!rows.some(r=>r.key===path)) return;
    return schemaSource(common);
  }
  const loc = locations.find(l=>l.prefix===path) || locations.find(l=>l.prefix===path.slice(0,path.lastIndexOf("/")));
  if (!loc) return;
  const {prefix,city,market} = loc;
  const country = market==="india" ? undefined : market==="united-arab-emirates" ? "UAE" : loc.country;
  const slug = path.slice(prefix.length+1);
  const source = sources.get(slug);
  if (slug && !source) return;
  const service = prefix==="/services" ? source : localize(source,city);
  if (service && prefix!=="/services" && slug!=="ai-generated-videos") {
    localFaqs(service,city,country);
    if (country) service.description = (source.name+" for businesses in "+city+", "+country+". "+(source.description||source.summary)).replaceAll("Delhi NCR",city);
    else if (!service.description.includes(city)) service.description = service.name+" in "+city+". "+service.description;
  }
  return schemaSource({...common,city,country,service,prefix});
}

export function validateSeo(state,path,edit) {
  const source = sourceFor(state,path);
  if (!source) return "Page not found.";
  const allowed = new Set(["schemaMode","schemaName","schemaDescription","schemaProvider"]);
  if (["service","film","industry"].includes(source.kind)) {
    allowed.add("schemaCategory");
    allowed.add("schemaArea");
  }
  if (source.crumbs) allowed.add("schemaBreadcrumb");
  if (source.offers) allowed.add("schemaOffers");
  if (source.items) allowed.add("schemaList");
  if (source.videos) allowed.add("schemaVideos");
  if (source.faqs.length) allowed.add("schemaFaq");
  for (const key of Object.keys(edit)) {
    if (!key.startsWith("schema") || key==="schemaMode") continue;
    if (!allowed.has(key) || (edit.schemaMode!=="custom" && !(key==="schemaName" && !edit.schemaMode)))
      return "Use the schema fields available for this page.";
  }
  if (edit.videoDates) {
    if (!source.videos || edit.schemaMode!=="custom" || Object.keys(edit.videoDates).some(id=>!source.videos.some(v=>v.id===id)))
      return "Choose an existing video.";
  }
  if (edit.questions && !source.faqs.length) return "This page has no question section.";
  const existing = new Set(source.faqs.map(([q])=>normalize(q)));
  for (const [question] of edit.questions||[]) {
    const key = normalize(question);
    if (!key || existing.has(key)) return "This question is already on the page. Edit the original answer instead.";
    existing.add(key);
  }
  if (edit.sourceName && !edit.sourceUrl) return "Add the source URL in GEO.";
  if (edit.imageAlt && !edit.image) return "Add the social image URL.";
  if (edit.canonical && new URL(edit.canonical).hash) return "Remove the fragment from the canonical URL.";
}

export async function inspectPage(source,fields) {
  // Only allow catalogued paths on the local frontend. Never fetch editor-provided URLs.
  const path = new URL(source.url).pathname;
  const response = await fetch("http://127.0.0.1:3000"+path,{
    redirect:"manual", signal:AbortSignal.timeout(90000),headers:{accept:"text/html"}
  });
  if (!response.ok) throw new Error("Frontend returned HTTP "+response.status);
  const root = parse(await response.text());
  const meta = key=>root.querySelector('meta[name="'+key+'"]')?.getAttribute("content") || "";
  const og = key=>root.querySelector('meta[property="og:'+key+'"]')?.getAttribute("content") || "";
  const scripts = root.querySelectorAll('script[type="application/ld+json"]');
  const expected = buildSchema(source,fields);
  const issues = [];
  let actual = null;
  if (scripts.length > 1) issues.push("Multiple JSON-LD blocks found. Review duplicate markup.");
  if (scripts.length) {
    try { actual = JSON.parse(scripts[0].rawText); }
    catch { issues.push("Malformed JSON-LD."); }
  }
  if (!isDeepStrictEqual(actual,JSON.parse(JSON.stringify(expected)))) issues.push("Rendered markup differs from the published template.");
  if (Array.isArray(actual?.["@graph"])) issues.push(...checkSchema(actual));
  const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute("href");
  const h1 = root.querySelectorAll("main h1");
  const title = root.querySelector("title")?.text;
  const robots = meta("robots");
  const description = meta("description");
  const images = root.querySelectorAll("main img");
  const missingAlt = images.filter(img=>!img.hasAttribute("alt")).length;
  if (!title) issues.push("Missing search title.");
  if (!description) issues.push("Missing meta description.");
  if (!canonical || new URL(canonical,source.url).href !== new URL(fields.canonical||source.url).href) issues.push("Check the rendered canonical URL.");
  if (h1.length!==1) issues.push("Found "+h1.length+" main headings. Review the page structure.");
  if (missingAlt) issues.push(missingAlt+" images have no alt attribute.");
  if (/noindex/i.test(robots)) issues.push("Indexing is disabled.");
  if (!og("image")) issues.push("No Open Graph image detected.");
  return {title,description,canonical,robots,googlebot:meta("googlebot"),h1:h1.map(h=>h.text.trim()),
    ogTitle:og("title"),ogImage:og("image"),card:meta("twitter:card"),blocks:scripts.length,
    types:actual?.["@graph"]?.flatMap?.(n=>n["@type"])||[],issues,checked:new Date(),url:source.url};
}

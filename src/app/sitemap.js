import data from "@/lib/published.json";
import { publicPath } from "@/lib/routes";
import { site } from "./site";
import { countries } from "./components/services/locations";
import { industries } from "./industry/industries";
import { cities, originalPath as cityPath } from "./components/services/locations";
import catalogue from "./components/services/service-catalogue.json";

export default function sitemap() {
  if (!site.url || site.noindex) return [];
  const paths = cities.flatMap(city => [
    cityPath(city), ...catalogue.map(({ slug }) => cityPath(city, slug)),
  ]);
  const international = countries.flatMap(country => country.cities.flatMap(city => [cityPath(city, "", country.slug), ...catalogue.map(({ slug }) => cityPath(city, slug, country.slug))]));
  const industryPaths = industries.map(({ slug }) => "/industry/" + slug);
  const extras = ["/contact", "/blog", "/brands", "/work/creative", "/work/brand-strategy", "/work/paid-media"].filter(p => data.seo[p]?.index);
  return ["/", ...extras, ...paths, ...international, ...industryPaths].filter(p => data.seo[p]?.sitemap !== false && data.seo[p]?.index !== false && (!data.seo[p]?.canonical || data.seo[p].canonical === site.url + publicPath(p))).map(path => ({ url: site.url + publicPath(path) }));
}

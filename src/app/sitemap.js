import data from "@/lib/published.json";
import { publicPath } from "@/lib/routes";
import { site } from "./site";
import { countries, cities, originalPath } from "./components/services/locations";
import { marketReady } from "./components/services/market-plan.mjs";
import { industries } from "./industry/industries";
import catalogue from "./components/services/service-catalogue.json";

export default function sitemap() {
  if (!site.url || site.noindex) return [];
  const services = ["", ...catalogue.map(item => item.slug)];
  const markets = [{ cities }, ...countries];
  const paths = markets.flatMap(market => market.cities.flatMap(city =>
    services.flatMap(slug => {
      const path = originalPath(city, slug, market.slug);
      const index = data.seo[path]?.index ?? marketReady(city, slug, market.slug);
      return index ? [path] : [];
    })
  ));
  const industryPaths = industries.map(({ slug }) => "/industry/" + slug);
  const extras = ["/contact", "/blog", "/brands", "/work/creative", "/work/brand-strategy", "/work/paid-media"].filter(p => data.seo[p]?.index);
  return ["/", "/projects", "/careers", ...extras, ...paths, ...industryPaths].filter(p => data.seo[p]?.sitemap !== false && data.seo[p]?.index !== false && (!data.seo[p]?.canonical || data.seo[p].canonical === site.url + publicPath(p))).map(path => ({ url: site.url + publicPath(path) }));
}

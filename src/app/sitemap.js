import { site } from "./site";
import countries from "./components/services/countries.json";
import { industries } from "./industry/industries";
import { cities, cityPath } from "./components/services/cities";
import catalogue from "./components/services/service-catalogue.json";

export default function sitemap() {
  if (!site.url || site.noindex) return [];
  const paths = cities.flatMap(city => [
    cityPath(city), ...catalogue.map(({ slug }) => cityPath(city, slug)),
  ]);
  const international = countries.flatMap(country => country.cities.flatMap(city => [cityPath(city, "", country.slug), ...catalogue.map(({ slug }) => cityPath(city, slug, country.slug))]));
  const industryPaths = industries.map(({ slug }) => "/industry/" + slug);
  return ["/", ...paths, ...international, ...industryPaths].map(path => ({ url: site.url + path }));
}

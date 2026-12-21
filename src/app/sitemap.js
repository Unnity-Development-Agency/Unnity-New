import { site } from "./site";
import { cities, cityPath } from "./components/services/cities";
import catalogue from "./components/services/service-catalogue.json";

export default function sitemap() {
  if (!site.url || site.noindex) return [];
  const paths = cities.flatMap(city => [
    cityPath(city), ...catalogue.map(({ slug }) => cityPath(city, slug)),
  ]);
  return ["/", ...paths].map(path => ({ url: site.url + path }));
}

import { site } from './site';
import catalogue from './components/services/service-catalogue.json';
export default function sitemap() {
  return site.url && !site.noindex
    ? ["/", "/Services", ...catalogue.map(service => service.href)].map(path => ({ url: `${site.url}${path}` }))
    : [];
}

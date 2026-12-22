import { resolveInternationalService } from "../../../../../components/services/international-pages";
import { serviceMetadata } from "../../../../../components/services/service-seo";
import ServiceLayout from "../../../../../components/services/ServiceLayout";
import FilmPage from "../../../../../Services/ai-generated-videos/FilmPage";
import countries from "../../../../../components/services/countries.json";
import { locationSlug } from "../../../../../components/services/locations";
export function generateStaticParams() { return countries.map(country => ({ country: country.slug, city: locationSlug(country.cities[0]), slug: "linkedin-ads" })); }
export async function generateMetadata({ params }) { return serviceMetadata(resolveInternationalService(await params)); }
export default async function Page({ params }) {
 const service = resolveInternationalService(await params);
 return service.slug === "ai-generated-videos" ? <FilmPage city={service.city} country={service.country} description={service.description} /> : <ServiceLayout service={service} />;
}

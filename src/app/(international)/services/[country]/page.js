import { notFound, redirect } from "next/navigation";
import countries from "../../../components/services/countries.json";
import { countryBySlug, cityPath } from "../../../components/services/locations";
export function generateStaticParams() { return countries.map(({ slug }) => ({ country: slug })); }
export default async function Page({ params }) {
 const country = countryBySlug((await params).country);
 if (!country) notFound();
 redirect(cityPath(country.cities[0], "", country.slug));
}

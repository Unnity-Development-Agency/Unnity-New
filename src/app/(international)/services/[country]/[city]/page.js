import { resolveLocation, locationMetadata, LocationDirectory } from "../../../../components/services/international-pages";
import countries from "../../../../components/services/countries.json";
import { locationSlug } from "../../../../components/services/locations";
export function generateStaticParams() { return countries.flatMap(country => country.cities.map(city => ({ country: country.slug, city: locationSlug(city) }))); }
export async function generateMetadata({ params }) { return locationMetadata(resolveLocation(await params)); }
export default async function Page({ params }) { return <LocationDirectory location={resolveLocation(await params)} />; }

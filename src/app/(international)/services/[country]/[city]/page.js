import DirectoryPage from "../../../../Services/DirectoryPage";
import { directoryMetadata } from "../../../../components/services/service-seo";
import { resolveLocation } from "../../../../components/services/international-pages";
import countries from "../../../../components/services/countries.json";
import { locationSlug } from "../../../../components/services/locations";
export function generateStaticParams() { return countries.flatMap(country => country.cities.map(city => ({ country: country.slug, city: locationSlug(city) }))); }

export async function generateMetadata({ params }) {
  const { city, country } = resolveLocation(await params);
  return directoryMetadata(city, country);
}

export default async function Page({ params }) {
  const { city, country } = resolveLocation(await params);
  return <DirectoryPage city={city} country={country} />;
}

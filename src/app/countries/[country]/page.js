import { notFound, redirect } from "next/navigation";
import countries from "../../components/services/countries.json";

export function generateStaticParams() {
  return countries.map(({ slug }) => ({ country: slug }));
}

export default async function CountryPage({ params }) {
  const { country: slug } = await params;
  const country = countries.find(item => item.slug === slug);
  if (!country) notFound();
  redirect(`/services/${country.slug}`);
}

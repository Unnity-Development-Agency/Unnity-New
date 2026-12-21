import { notFound } from "next/navigation";
import { cities, cityFromSlug } from "../../components/services/cities";
import { serviceMetadata } from "../../components/services/service-seo";
import DirectoryPage from "../DirectoryPage";

export function generateStaticParams() {
  return cities.slice(1).map(city => ({ city: city.toLowerCase() }));
}

export async function generateMetadata({ params }) {
  const city = cityFromSlug((await params).city);
  if (!city) notFound();
  return serviceMetadata({
    city, seoTitle: "Digital Marketing, Creative & Web Development Services in " + city,
    description: `Explore SEO, paid media, content, website and app development for businesses in ${city}. Compare deliverables and plan your project with Unnity Media.`,
  });
}

export default async function Page({ params }) {
  const city = cityFromSlug((await params).city);
  if (!city) notFound();
  return <DirectoryPage city={city} />;
}

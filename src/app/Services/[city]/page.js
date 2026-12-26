import { locationSlug } from "@/app/components/services/locations";
﻿import { notFound } from "next/navigation";
import { cities, cityFromSlug } from "../../components/services/cities";
import { directoryMetadata } from "../../components/services/service-seo";
import DirectoryPage from "../DirectoryPage";

export function generateStaticParams() {
  return cities.slice(1).map(city => ({ city: locationSlug(city) }));
}

export async function generateMetadata({ params }) {
  const city = cityFromSlug((await params).city);
  if (!city) notFound();
  return directoryMetadata(city);
}

export default async function Page({ params }) {
  const city = cityFromSlug((await params).city);
  if (!city) notFound();
  return <DirectoryPage city={city} />;
}

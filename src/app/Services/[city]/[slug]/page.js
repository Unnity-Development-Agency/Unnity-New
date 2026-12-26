import { localFaqs } from "@/app/components/services/localize.mjs";
import { locationSlug } from "@/app/components/services/locations";
﻿import { notFound } from "next/navigation";
import { cities, cityFromSlug } from "../../../components/services/cities";
import { localize, serviceMetadata } from "../../../components/services/service-seo";
import ServiceLayout from "../../../components/services/ServiceLayout";
import FilmPage from "../../ai-generated-videos/FilmPage";
import { services } from "../services";

const film = {
  slug: "ai-generated-videos",
  seoTitle: "AI Video Production & Ad Films in Delhi NCR",
  description: "AI video production in Delhi NCR for brand commercials, product films, social ads and multilingual videos. Plan scripts, edits and language versions with Unnity Media.",
};
const catalogue = [...services, film];

export function generateStaticParams() {
  return cities.slice(1).flatMap(place => catalogue.map(({ slug }) => ({ city: locationSlug(place), slug })));
}

function resolveService(params) {
  const city = cityFromSlug(params.city);
  const source = catalogue.find(item => item.slug === params.slug);
  if (!city || !source) notFound();
  const service = { ...localize(source, city), city };
  if (source === film) return service;
  if (!service.description.includes(city)) {
    service.description = service.name + " in " + city + ". " + service.description;
  }
  localFaqs(service, city);
  return service;
}

export async function generateMetadata({ params }) {
  return serviceMetadata(resolveService(await params));
}

export default async function Page({ params }) {
  const service = resolveService(await params);
  return service.slug === film.slug
    ? <FilmPage city={service.city} description={service.description} />
    : <ServiceLayout service={service} />;
}

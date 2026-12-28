import PageSchema from "@/app/components/PageSchema";
import { managed } from "@/lib/seo";
﻿import { Suspense } from "react";
import { notFound } from "next/navigation";
import { industries } from "../industries";
import { markets } from "../../components/services/preferences";
import { industryContent } from "./content.mjs";
import { resolveCopy } from "@/lib/service-template.mjs";
import snapshot from "@/lib/published.json";
import { publicPath } from "@/lib/routes";
import { industryMetadata } from "./search";
import IndustryServices from "./IndustryServices";
import ProjectSpotlight from "./ProjectSpotlight";
import IndustryReviews from "./IndustryReviews";
import Footer from "../../components/Footer";
import IndustryFAQ from "./IndustryFAQ";
import { industryFaqs } from "./faqs.mjs";

import HowWeWork from "../../components/HowWeWork";
import "../../home-refresh.css";
import MarketingSection from "./MarketingSection";
import Earth from "./Earth";
import Actions, { Counters } from "./Actions";
import "./industry.css";

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

async function getIndustry(params) {
  const { slug } = await params;
  const industry = industries.find(item => item.slug === slug);
  if (!industry) notFound();
  return industry;
}

export async function generateMetadata({ params }) {
  const { slug } = await getIndustry(params);
  return managed("/industry/" + slug, industryMetadata(slug));
}

const stats = [
  [industries.length, "Industries"],
  [70, "Services", "+"],
  [markets.length, "Countries"],
];

export default function IndustryPage({ params }) {
  return (
    <Suspense fallback={<main className="industry-hero" aria-busy="true" />}>
      <IndustryContent params={params} />
      <Footer />
    </Suspense>
  );
}

async function IndustryContent({ params }) {
  const { title, slug } = await getIndustry(params);
  const path = "/industry/" + slug;
  const overrides = resolveCopy(snapshot.pages,path,{industry:title,slug:publicPath(path).split("/").pop()});
  const {values,story,cards,work} = industryContent(slug,overrides);
  return (
    <main id="main-content">
      <div className="industry-hero">
        <div className="industry-layout">
          <div className="industry-copy">
            <h1>{values.title} <span>{values.accent}</span></h1>
            <p>{values.intro}</p>
            <Actions primary={values.primary} secondary={values.secondary} />
            <Counters stats={stats.map(([count,,suffix],i)=>[count,values["stat"+i],suffix])} />
          </div>
          <Earth key={slug} industry={title} />
        </div>
      </div>
      <MarketingSection key={slug} content={story} />
      <IndustryServices cards={cards} copy={values} />
      <div className="home-page">
        <HowWeWork copy={overrides} />
      </div>
      <ProjectSpotlight key={`project-${slug}`} work={work} heading={values.projectHeading} action={values.projectAction} />
      <div className="home-page">
        <IndustryReviews />
        <IndustryFAQ key={slug} {...industryFaqs[slug]} />
      </div>
      <PageSchema path={path} />
    </main>
  );
}

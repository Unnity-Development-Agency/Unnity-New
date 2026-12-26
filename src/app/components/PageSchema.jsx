import { site } from "../site";
import data from "@/lib/published.json";
import { publicPath } from "@/lib/routes";
import { originalPath, countryLabel, countryBySlug } from "./services/locations";
import { schemaSource } from "@/lib/schema-source.mjs";
import { buildSchema, questions } from "@/lib/schema.mjs";

export default function PageSchema({ path, service, city = "Delhi", country, slug }) {
  const prefix = originalPath(city,"",country);
  const key = path || originalPath(city,slug,country);
  const edit = data.seo[key] || {};
  const source = schemaSource({path:key,pages:data.pages,site,publicPath,service,city,
    country:countryLabel(countryBySlug(country)),prefix});
  const graph = buildSchema(source,edit);
  const extra = questions(source,edit).slice(questions(source,{}).length);
  return <>
    {graph && <script type="application/ld+json"
      dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,"\\u003c")}}/>}
    {(extra.length > 0 || edit.summary || edit.sourceUrl) &&
      <section aria-label="Additional information" className="mx-auto w-full max-w-4xl px-6 py-10 text-left">
        {edit.summary && <p className="mb-4 text-lg leading-relaxed">{edit.summary}</p>}
        {extra.map(([q,a])=><details key={q} className="border-t border-current/20 py-4">
          <summary className="cursor-pointer font-semibold">{q}</summary>
          <p className="mt-2 leading-relaxed">{a}</p>
        </details>)}
        {edit.sourceUrl && <a className="mt-4 inline-block underline" href={edit.sourceUrl}>{edit.sourceName || "View source"}</a>}
      </section>}
  </>;
}

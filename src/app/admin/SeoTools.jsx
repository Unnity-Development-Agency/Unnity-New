import { useEffect, useState } from "react";
import { CheckCircle2, CircleAlert, RefreshCw, Copy, ExternalLink } from "lucide-react";
import { apiRequest } from "@/lib/api.mjs";
import { buildSchema, checkSchema, normalize, questions } from "@/lib/schema.mjs";
import Loader from "./Loader";
import { cityFromSlug, countryBySlug, countryCity } from "../components/services/locations";
import { marketReady } from "../components/services/market-plan.mjs";

function defaultIndex(path, source) {
  if (source.placeholder) return false;
  if (!path.startsWith("/services/")) return true;
  const [, , first, second, third] = path.split("/");
  const country = countryBySlug(first);
  if (country) return marketReady(countryCity(country, second), third, country.slug);
  const city = cityFromSlug(first);
  return city ? marketReady(city, second) : marketReady("Delhi", first);
}

export const schemaField = key => key.startsWith("schema") || key==="videoDates";
export function cleanOptions(options) {
  const result = {};
  for (const [key,value] of Object.entries(options)) {
    if (schemaField(key) && key!=="schemaMode" && options.schemaMode!=="custom") continue;
    if (key==="videoDates" && !Object.values(value).some(Boolean)) continue;
    if (key==="questions" && !value.length) continue;
    if (typeof value==="string" && !value.trim()) continue;
    result[key] = typeof value==="string" ? value.trim() : value;
  }
  return result;
}

function Check({pass,children}) {
  const Icon = pass ? CheckCircle2 : CircleAlert;
  return <div className="flex items-start gap-2 py-1.5"><Icon size={15} className={pass?"mt-0.5 shrink-0 text-emerald-700":"mt-0.5 shrink-0 text-amber-700"}/>{children}</div>;
}

export default function SeoTools({path,revision,tab,options,update,live,ask}) {
  const [retry,refresh] = useState(0);
  const [result,setResult] = useState(null);
  const [copied,setCopied] = useState("");
  const request = path+":"+revision+":"+retry;
  useEffect(()=>{
    const controller = new AbortController();
    const timer = setTimeout(()=>{
      apiRequest("cms/seo?path="+encodeURIComponent(path),{signal:controller.signal})
        .then(data=>setResult({...data,request}))
        .catch(e=>{ if (!controller.signal.aborted) setResult({request,error:e.message}); });
    },300);
    return ()=>{clearTimeout(timer);controller.abort();};
  },[path,request]);
  const retryButton = <button type="button" className="tool-button" onClick={()=>refresh(retry+1)}><RefreshCw size={14}/> Recheck</button>;
  if (result?.request!==request) return <div className="seo-box seo-checking" aria-busy="true">
    <Loader compact label="Checking the frontend and saved settings. This may take a minute…"/>
  </div>;
  if (result.error || revision!==result.revision) return <div className="seo-box" role="alert">{result.error || "Settings changed. Reload before editing."} {retryButton}</div>;
  const {source,report} = result;
  const edit = {...live,...cleanOptions(options)};
  const mode = options.schemaMode || "automatic";
  const graph = buildSchema(source,edit);
  const issues = checkSchema(graph);
  const json = JSON.stringify(graph,null,2);
  const rows = options.questions || [];
  const service = ["industry","service","film"].includes(source.kind);
  const types = [...new Set(graph?.["@graph"].flatMap(node=>node["@type"])||[])];
  const text = (key,label,placeholder,maxLength=150) => <label>{label}
    <input type="text" maxLength={maxLength} placeholder={placeholder} value={options[key]||""} onChange={e=>update({...options,[key]:e.target.value})}/>
  </label>;
  function toggle(key,label) {
    return <label className="tool-toggle"><input type="checkbox" checked={options[key]!==false}
      onChange={e=>update({...options,[key]:e.target.checked})}/>{label}</label>;
  }
  function reset() {
    ask({title:"Reset this schema?",text:"Use the automatic template. Search, indexing, social, GEO and AEO settings stay unchanged.",action:"Reset schema",
      run:()=>update(Object.fromEntries(Object.entries(options).filter(([key])=>!schemaField(key))))});
  }
  const siteBlocked = result.noindex || !(live.index ?? defaultIndex(path, source));
  const canonical = live.canonical || source.url;
  const visibleQuestions = questions(source,edit);
  const updateRow = (i,j,value)=>update({...options,questions:rows.map((pair,n)=>n===i?pair.map((v,k)=>k===j?value:v):pair)});
  return <div className="seo-tools">
    <div className="seo-box flex flex-wrap items-center justify-between gap-2">
      <div><strong>Published frontend</strong>
        <p>{report.error || (report.blocks+" JSON-LD block"+(report.blocks===1?"":"s")+" · "+report.issues.length+" checks to review · "+new Date(report.checked).toLocaleTimeString())}</p>
      </div>{retryButton}
      {!report.error && <details className="w-full"><summary>Inspect rendered page</summary>
        <p>{report.url}</p>
        {report.issues.map(issue=><Check key={issue}>{issue}</Check>)}
        <dl>{Object.entries({Title:report.title,Description:report.description,Canonical:report.canonical,Robots:report.robots,Googlebot:report.googlebot,
          H1:report.h1.join(" / "),"Open Graph":report.ogTitle,"Social image":report.ogImage,"X card":report.card,Schema:report.types.join(", ")})
          .map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value||"Not detected"}</dd></div>)}</dl></details>}
    </div>
    {tab==="Indexing" && <div className="seo-box">
      <strong>Draft visibility</strong>
      <Check pass={!siteBlocked}>{siteBlocked?"Indexing is blocked by the page or site settings.":"Page allows indexing."}</Check>
      <Check pass={canonical===source.url}>Canonical · {canonical}</Check>
      <p>Sitemap · {siteBlocked || live.sitemap===false || canonical!==source.url ? "Excluded" : "Included"}</p>
      {live.sitemap===true && (siteBlocked || canonical!==source.url) && <Check>Indexing or canonical settings prevent inclusion.</Check>}
    </div>}
    {tab==="Schema" && <>
      <div className="seo-box">
        <div className="flex flex-wrap items-center justify-between gap-2"><strong>Structured data</strong>
          <button type="button" className="tool-button" onClick={reset}>Reset schema</button></div>
        <div className="schema-modes">{["automatic","custom","disabled"].map(key=>
          <button key={key} type="button" aria-pressed={mode===key}
            onClick={()=>update({...options,schemaMode:key==="automatic"?"":key})}>{key[0].toUpperCase()+key.slice(1)}</button>)}</div>
        <p>{mode==="disabled"?"No JSON-LD will be emitted on this page. Indexing is unchanged.":mode==="custom"?"Edit this template in place. Blank fields inherit the automatic values.":"Generated from the page content and SEO settings."}</p>
        {mode==="custom" && <>
          {text("schemaName",service?"Service name":"Page name",source.name)}
          {text("schemaDescription","Description",live.description||source.description,500)}
          {text("schemaProvider","Provider name",source.brand)}
          {service && <>{text("schemaCategory","Service category",source.name)}
            {text("schemaArea","Areas served · comma separated",source.areas?.join(", "),400)}</>}
          {source.faqs.length>0 && toggle("schemaFaq","FAQ markup")}
          {source.crumbs && toggle("schemaBreadcrumb","Breadcrumbs")}
          {source.offers && toggle("schemaOffers","Service offerings")}
          {source.items && toggle("schemaList","Item list")}
          {source.videos && toggle("schemaVideos","Video markup")}
          {source.videos && options.schemaVideos!==false && source.videos.map(v=><label key={v.id}>Upload date · {v.name}
            <input type="date" max={new Date().toISOString().slice(0,10)} value={options.videoDates?.[v.id]||""} onChange={e=>{
              const dates = {...options.videoDates};
              if (e.target.value) dates[v.id]=e.target.value; else delete dates[v.id];
              update({...options,videoDates:dates});
            }}/></label>)}
        </>}
      </div>
      {graph && <div className="seo-box"><strong>Draft JSON-LD · one graph</strong>
        <p>{types.join(" · ")}</p>
        {!issues.length && <Check pass>Local checks passed for identifiers, references and URLs.</Check>}
        {issues.map(issue=><Check key={issue}>{issue}</Check>)}
        <div className="my-3 flex flex-wrap gap-2">
          <button type="button" className="tool-button" onClick={async()=>{
            try {await navigator.clipboard.writeText(json);setCopied("Copied");}
            catch {setCopied("Select the preview to copy");}
          }}><Copy size={14}/>{copied || "Copy JSON-LD"}</button>
          <a className="tool-button" target="_blank" rel="noreferrer" href={"https://search.google.com/test/rich-results?url="+encodeURIComponent(source.url)}>Test live URL <ExternalLink size={14}/></a>
          <a className="tool-button" target="_blank" rel="noreferrer" href="https://validator.schema.org/">Schema validator <ExternalLink size={14}/></a>
        </div>
        <p>External tests use the deployed site. Copy the draft into a code test to check unpublished edits.</p>
        <pre>{json}</pre>
      </div>}
    </>}
    {tab==="GEO" && <div className="seo-box">
      <strong>Generative search and local context</strong>
      <p>Describe what this page offers. Use a verifiable source for factual claims. These details appear on the public page.</p>
      <Check pass={!siteBlocked && live.snippetLimit!==0}>{siteBlocked || live.snippetLimit===0 ? "Review indexing and snippet permissions." : "Indexing and text snippets are allowed."}</Check>
      <p>Provider · {edit.schemaProvider||source.brand}</p>
      {service && <p>Area served · {edit.schemaArea || source.areas?.join(", ") || "No specific area"} {source.country}</p>}
      <label>Page summary · {(options.summary||"").length}/600
        <textarea rows={4} maxLength={600} value={options.summary||""} onChange={e=>update({...options,summary:e.target.value})}/>
      </label>
      {text("sourceName","Source label","Name of the supporting resource")}
      {text("sourceUrl","Source URL","https://…",1800)}
      <p>Only link to material that supports the visible content.</p>
    </div>}
    {tab==="AEO" && <div className="seo-box">
      <strong>Answer engine optimization</strong>
      <p>{visibleQuestions.length} questions · {types.includes("FAQPage")?"One FAQ block":"FAQ markup inactive"}</p>
      <p>These checks describe page content. They do not measure AI citations or rankings.</p>
      {source.faqs.map(([q,a],i)=><details key={i}><summary>{q}</summary><p>{a}</p></details>)}
      {!source.faqs.length ? <p>This template has no FAQ section. Use the GEO summary for a direct answer.</p> : <>
        <p>Additional answers are visible on this page. To change a template answer, use Page Editor V1 where available.</p>
        {rows.map(([q,a],i)=><div className="seo-box" key={i}>
          <label>Question {i+1}<input maxLength={240} value={q} onChange={e=>updateRow(i,0,e.target.value)}/></label>
          {q && [...source.faqs,...rows.slice(0,i)].some(([v])=>normalize(v)===normalize(q)) && <Check>Duplicate question. Edit the original instead.</Check>}
          <label>Answer<textarea rows={3} maxLength={1600} value={a} onChange={e=>updateRow(i,1,e.target.value)}/></label>
          <button type="button" className="tool-button" onClick={()=>update({...options,questions:rows.filter((_,n)=>n!==i)})}>Remove answer</button>
        </div>)}
        <button type="button" disabled={rows.length>=5} className="tool-button" onClick={()=>update({...options,questions:[...rows,["",""]]})}>Add visible Q&amp;A</button>
      </>}
    </div>}
  </div>;
}

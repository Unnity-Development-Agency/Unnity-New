import { useEffect, useState } from "react";
import { RefreshCw, RotateCcw, CalendarDays, Search, Archive, Radio, History, Clock3, FilePenLine, CircleCheck, ArrowLeft, ArrowRight, Inbox } from "lucide-react";
import { apiRequest } from "@/lib/api.mjs";

const groups = {pages:"Content",seo:"SEO",routes:"URL",markets:"Location",redirects:"Redirect"};
const tabs = [
  ["","All changes",History],["live","Currently Live",Radio],["available","Restorable",RotateCcw],
  ["expired","Expired",Clock3],["activity","Activity only",FilePenLine],["published","Published versions",Archive],
];
const date = new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"long",year:"numeric"});
const time = new Intl.DateTimeFormat("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"});

function pageName(path,data) {
  if (path==="/industry") return "Industry folder";
  if (path==="/work") return "Work folder";
  if (path==="/industry/@shared") return "All industries";
  if (path==="/services/@shared") return "All standard services";
  if (path==="/services/@films") return "AI video template";
  if (path==="/services/@directory") return "Service directory";
  const key = path.replace("/services/@service/","/services/");
  return data.rows.find(r=>r.key===key)?.name || path.split("/").pop().replaceAll("-"," ");
}

const initial = {search:"",group:"",status:"",from:"",to:"",page:0};

function query(filters) {
  const params = new URLSearchParams(filters);
  for (const key of ["from","to"]) {
    if (!filters[key]) continue;
    const day = new Date(filters[key]+"T00:00:00");
    if (key === "to") day.setDate(day.getDate()+1);
    params.set(key,day.toISOString());
  }
  return params;
}

export default function ChangeHistory({ data, ask, save, saving }) {
  const [filters,setFilters] = useState(initial);
  const [result,setResult] = useState(null);
  const [retry,setRetry] = useState(0);
  useEffect(()=>{
    if (data.preview) return;
    const timer = setInterval(()=>setRetry(n=>n+1),30000);
    return ()=>clearInterval(timer);
  },[data.preview]);
  const change = (key,value) => setFilters({...filters,page:0,[key]:value});
  const url = "cms/changes?" + query(filters);
  const request = [url,data.revision,retry].join(":");
  useEffect(()=>{
    if (data.preview) return;
    const controller = new AbortController();
    const timer = setTimeout(()=>{
      apiRequest(url,{signal:controller.signal})
        .then(payload=>setResult({...payload,request}))
        .catch(()=>{if (!controller.signal.aborted) setResult({request,error:true});});
    },200);
    return ()=>{clearTimeout(timer);controller.abort();};
  },[url,request,data.preview]);
  function restore(row) {
    ask({
      title:"Restore "+row.label+"?",
      text:"Replace the " + groups[row.group] + " draft for " + row.path +
        " with its state before this publish. Other drafts stay unchanged. Review before publishing.",
      action:"Restore to draft",
      run:()=>save({type:"restore",id:row._id}),
    });
  }
  const loading = result?.request !== request;
  const showList = result?.request.startsWith(url+":"+data.revision+":");
  return <section className="change-history">
    <div className="history-controls">
      <nav aria-label="History status">
        {tabs.map(([key,name,Icon])=><button type="button" key={key} aria-pressed={filters.status===key}
          onClick={()=>change("status",key)}><Icon size={16}/>{name}</button>)}
      </nav>
      <div className="record-filters">
        <label>Search history<div><Search size={16}/><input type="search" placeholder="Page, field or version" value={filters.search} onChange={e=>change("search",e.target.value)}/></div></label>
        <label>Category<select value={filters.group} onChange={e=>change("group",e.target.value)}>
          <option value="">All categories</option>
          {Object.entries(groups).map(([key,name])=><option key={key} value={key}>{name}</option>)}
        </select></label>
        <label>From<input type="date" value={filters.from} max={filters.to} onChange={e=>change("from",e.target.value)}/></label>
        <label>Through<input type="date" value={filters.to} min={filters.from} onChange={e=>change("to",e.target.value)}/></label>
        <button onClick={()=>setFilters(initial)}>Reset</button>
      </div>
    </div>
    <div className="record-tools">
      <span><Clock3 size={15}/>Newest first · {date.resolvedOptions().timeZone}</span>
      <button disabled={data.preview || loading} onClick={()=>setRetry(n=>n+1)}><RefreshCw size={15}/> Refresh</button>
    </div>
    {data.preview ? <p className="history-empty">Change history requires the CMS.</p> : !showList ? <p role="status">Loading history…</p> :
      result.error ? <p role="alert">History unavailable. Refresh to retry.</p> : <>
      {!result.rows.length && <div className="history-empty"><Inbox size={28}/><strong>No matching changes</strong>
        <button onClick={()=>setFilters(initial)}>Show all changes</button></div>}
      {Object.entries(Object.groupBy(result.rows,row=>date.format(new Date(row.archived)))).map(([day,rows])=>
        <section className="record-day" key={day}>
          <h2><CalendarDays size={18}/>{day}</h2>
          {rows.map(row=>{
            const version = row.version !== undefined;
            const Icon = row.live ? CircleCheck : row.expired ? Clock3 : version ? Archive : FilePenLine;
            return <article key={row._id} data-live={row.live} data-expired={row.expired}>
              <div className="record-action">
                <Icon size={18}/>
                <div><strong>{row.live ? "Published" : version ? "Archived" : row.action}</strong>
                  <time dateTime={row.archived}>{time.format(new Date(row.archived))}</time>
                </div>
              </div>
              <div className="record-page">
                <strong>{pageName(row.path,data)}</strong><span>{groups[row.group]}</span>
                <p>{row.path}</p>
                {row.changed?.length>0 && <details><summary>{row.changed.length} {row.changed.length===1?"field":"fields"} changed</summary>
                  {row.changed.map(key=>key.replace(/([a-z])([A-Z])/g,"$1 $2")).join(", ")}</details>}
                {version && !row.expired && row.fieldCount!=null && <p>{row.fieldCount===0?"Restores inherited defaults":"Restores "+row.fieldCount+" custom "+(row.fieldCount===1?"field":"fields")}</p>}
              </div>
              <div className="record-version">{row.label && <strong>{row.label}</strong>}
                {row.live ? <span className="live-badge">Currently Live</span> : version && <span>{row.expired?"Expired":"Restorable"}</span>}
              </div>
              {version && !row.expired && <button disabled={saving} onClick={()=>restore(row)}><RotateCcw size={15}/> Restore</button>}
            </article>;
          })}
        </section>)}
      {(filters.page>0 || result.more) && <div className="record-paging">
        <button disabled={!filters.page} onClick={()=>change("page",filters.page-1)}><ArrowLeft size={15}/>Previous</button>
        Page {filters.page+1}
        <button disabled={!result.more} onClick={()=>change("page",filters.page+1)}>Next<ArrowRight size={15}/></button>
      </div>}
    </>}
  </section>;
}

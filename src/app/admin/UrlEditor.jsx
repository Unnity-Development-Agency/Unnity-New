import { useState } from "react";
import { FolderOpen, ArrowRight, Save, BriefcaseBusiness, Building2, MapPin, FileText, CornerDownRight, ChevronRight, Link2, Check } from "lucide-react";
import { mapping, pageKeys } from "@/lib/url-manager.mjs";
import { site } from "../site";

function FolderIcon({size}) {
  return <svg className="folder-motion" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
    <path fill="#e8e2fa" d="M3 25V8q0-2 2-2h7l3 3h11q2 0 2 2v14Z"/>
    <g className="folder-paper">
      <rect x="6" y="11" width="19" height="14" rx="1.5" fill="white"/>
      <path d="M10 15h11m-11 3h7" opacity=".5"/>
    </g>
    <path className="folder-cover" fill="#f1edff" d="M3 25V12h25v13q0 2-2 2H5q-2 0-2-2Z"/>
  </svg>;
}

const icons = {"Root folders":FolderIcon,"Service URLs":BriefcaseBusiness,"Industry URLs":Building2,"Location URLs":MapPin,"Other pages":FileText,Redirects:CornerDownRight};

export function UrlNavigation({data,rows,row,selected,choose}) {
  const folders = rows.filter(item=>item.group==="Root folders");
  const keys = row.group==="Root folders" ? [...pageKeys(data)] : [];
  return <>
    <nav className="url-categories" aria-label="URL categories">
      {Object.entries(icons).map(([group,Icon])=><button type="button" key={group} aria-pressed={row.group===group}
        onClick={()=>{if(group!==row.group) choose(group==="Root folders"?"@folders":rows.find(item=>item.group===group).key);}}>
        <Icon size={17}/>{group}
      </button>)}
    </nav>
    {row.group==="Root folders" && <section className="folder-picker">
      <h2><FolderOpen size={20}/>Select folder</h2>
      <p>A folder is the first part of a URL. Renaming it changes every page inside it.</p>
      <div className="folder-grid">{folders.map(item=>{
        const active = selected===item.key;
        const count = keys.filter(path=>path===item.key || path.startsWith(item.key+"/")).length;
        return <button key={item.key} type="button" aria-pressed={active} onClick={()=>choose(item.key)}>
          <FolderIcon size={32}/><strong>{item.name}</strong>{active ? <Check size={17}/> : <ChevronRight size={16}/>}
          <span>{item.url}</span><small>{count.toLocaleString("en-IN")} {count===1?"page":"pages"}</small>
        </button>;
      })}</div>
    </section>}
  </>;
}

function Redirects({data,save,ask}) {
  const [source,setSource] = useState("");
  const [target,setTarget] = useState("");
  const [search,setSearch] = useState("");
  const {publicPath} = mapping(data);
  const manual = Object.entries(data.redirects||{}).map(([from,entry])=>({from,to:publicPath(entry.target),manual:true}));
  const automatic = Object.entries(data.routes).flatMap(([key,entry])=>entry.history.map(slug=>{
    const to = publicPath(key);
    return {from:to.slice(0,to.lastIndexOf("/")+1)+slug,to};
  }));
  const records = [...manual,...automatic].filter(r=>(r.from+" "+r.to).includes(search.trim().toLowerCase()));
  return <div className="url-editor">
    <p>Use paths on this site. Published redirects are permanent (308) and keep query parameters.</p>
    <form onSubmit={e=>{e.preventDefault();save({type:"redirect",source,target});}}>
      <label>Old path<input name="source" required value={source} onChange={e=>setSource(e.target.value)} placeholder="/old-page" maxLength={600}/></label>
      <label>Destination<input name="target" required list="url-targets" value={target} onChange={e=>setTarget(e.target.value)} placeholder="/services/website-development" maxLength={600}/></label>
      <datalist id="url-targets">{data.rows.filter(r=>r.group!=="Countries").map(r=><option key={r.key} value={r.url}>{r.name}</option>)}</datalist>
      <button className="url-save"><Save size={15}/>{data.redirects?.[source]?"Update redirect":"Save redirect"}</button>
    </form>
    <h3>Redirects ({records.length})</h3>
    <input type="search" aria-label="Search redirects" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search old or new paths"/>
    {!records.length && <p>No matching redirects.</p>}
    {records.map(({from,to,manual})=><div key={from} className="url-record">
      <small>{manual?"Manual":"Automatic · includes child paths"}</small>
      <div>{from} <ArrowRight size={15}/> {to}</div>
      {manual && <button type="button" onClick={()=>ask({title:"Remove redirect?",text:from+" will stop redirecting after publication.",action:"Remove",run:()=>save({type:"redirect",source:from,target:null})})}>Remove</button>}
    </div>)}
  </div>;
}

export default function UrlEditor(props) {
  if (props.row.key==="@redirects") return <Redirects {...props}/>;
  return <Rename {...props}/>;
}

function Rename({row,data,save,ask}) {
  const current = row.url.split("/").pop();
  const [limit,show] = useState(10);
  const [slug,setSlug] = useState(current);
  const valid = /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);
  const {publicPath} = mapping(data);
  const next = mapping({...data,routes:{...data.routes,[row.key]:{slug,history:[]}}});
  const affected = [...pageKeys(data)].filter(key=>key===row.key || key.startsWith(row.key+"/") ||
    (row.title && key.startsWith("/services/") && key.endsWith(row.key.slice(9))));
  const preview = site.url+next.publicPath(row.key);
  const previous = data.routes[row.key]?.history || [];
  return <form className="url-editor" onSubmit={e=>{
    e.preventDefault();
    if (!valid || slug===current) return;
    ask({title:"Save this URL change?",text:"This affects "+affected.length+" pages. Old links will redirect after publishing.",action:"Save draft",run:()=>save({type:"rename",key:row.key,slug})});
  }}>
    <label>{row.folder || row.key==="/services" ? "URL slug (folder name)" : "URL slug"}
      <input name="slug" required maxLength={90} pattern="[a-z0-9]+(-[a-z0-9]+)*" value={slug} onChange={e=>setSlug(e.target.value)}/>
    </label>
    <p>Use lowercase letters, numbers and hyphens. Leave out the domain and slashes.</p>
    <div className="seo-box url-preview">
      <strong><Link2 size={17}/> URL preview</strong>
      <div><span>Current URL</span>{site.url+row.url}</div>
      <div><span>New URL</span>{valid ? preview : "Enter a valid slug."}</div>
      {row.folder && <p>This is a folder prefix. Only its child pages open directly.</p>}
      <details><summary>View {affected.length.toLocaleString("en-IN")} affected {affected.length===1?"page":"pages"}</summary>
      {valid && <div className="url-examples">{affected.slice(0,limit).map(key=><div className="url-record" key={key}>
        {publicPath(key)!==next.publicPath(key) && <small>{publicPath(key)} →</small>}
        {next.publicPath(key)}
      </div>)}{affected.length>limit && <button type="button" onClick={()=>show(limit+30)}>Show more paths</button>}</div>}
      </details>
    </div>
    <p>Old URLs redirect automatically after publishing. Check any custom canonical URLs in SEO.</p>
    {previous.length>0 && <p>Previous slugs · {previous.join(", ")}</p>}
    <button disabled={!valid || slug===current} className="url-save"><Save size={15}/> Save URL draft</button>
  </form>;
}

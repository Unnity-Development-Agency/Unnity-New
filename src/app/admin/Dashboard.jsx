"use client";

import { buildCatalog } from "@/lib/admin-catalog.mjs";
import snapshot from "@/lib/published.json";
import services from "../components/services/service-catalogue.json";
import { managerRows } from "@/lib/url-manager.mjs";
import ChangeHistory from "./ChangeHistory";
import Schedule from "./Schedule";
import Dropdown from "./Dropdown";
import "./admin.css";
import "./workspace.css";
import "./history-motion.css";
import PageEditor from "./PageEditor";
import Loader from "./Loader";
import Publish, { postSettings } from "./Publish";
import Image from "next/image";
import { Confirmation, Toast } from "./Feedback";
import { Fragment, useEffect, useRef, useState, useDeferredValue } from "react";
import { History, ChevronDown, BriefcaseBusiness, Building2, CalendarClock, Layers, MapPin, Search, Link2, Globe2, FilePenLine, PanelLeft, ArrowUpRight } from "lucide-react";
import { apiRequest } from "@/lib/api.mjs";
import RouteEditor, { UrlNavigation } from "./UrlEditor";
import { SeoEditor, MarketEditor, input } from "./Editors";

function publishedPreview() {
  const rows = services.map(item => ({
    key: "/services/" + item.slug, name: item.name, group: item.parent || item.category,
    title: item.name, description: item.summary,
  }));
  return { ...buildCatalog(snapshot, rows), changes: [], preview: true };
}

const sections = {
  pages: [FilePenLine, "Page Editor V1", "Edit a shared template or customize one service or location.", PageEditor],
  industry: [Building2, "Industry", "Edit one industry page or update the shared industry template.", PageEditor],
  routes: [Link2, "URLs & redirects", "Choose a category, then select a page or folder to edit its URL.", RouteEditor],
  seo: [Search, "SEO", "Select a page to review its search appearance, structured data and indexing.", SeoEditor],
  markets: [Globe2, "Locations", "Add countries and cities to the service directory.", MarketEditor],
  schedule: [CalendarClock, "Schedule", "Upcoming releases and scheduled publishing history."],
  history: [History, "History", "Currently Live shows the published CMS version. Restoring a backup creates a draft."],

};

function rowsFor(view, data) {
  if (view === "routes") return managerRows(data);
  if (view === "industry") return data.rows.filter(r => r.group === "Industries");
  if (view === "schedule" || view === "history") return [];
  if (view === "pages") return data.rows.filter(r => r.key === "/services" || r.title).map(r => r.key === "/services" ? {...r,name:"Service directory"} : r);
  if (view === "markets") return [{ key: "", name: "+ Add country" }, ...data.markets.map(m => ({ ...m, key: m.slug, url: m.cities.length + " cities" }))];
  return data.rows.filter(r => view === "seo" ? r.group !== "Countries" : r.key !== "/");
}

export default function Dashboard({ initialView = "seo" }) {
  const publishButton = useRef(null);
  const [toolbar, setToolbar] = useState(null);
  const [collapsed, collapse] = useState(false);
  const [data, setData] = useState(null);
  const [view, setView] = useState(initialView);
  const isIndustry = view === "industry";
  const editingPages = view === "pages" || isIndustry;
  const [expanded, expand] = useState(editingPages);
  const [key, select] = useState(initialView === "pages" ? "/services/ui-ux-design" : "/");
  const [scope, setScope] = useState(initialView === "industry" ? "page" : "shared");
  const [targets, setTargets] = useState([]);
  const [place, setPlace] = useState("/services");
  const [query, search] = useState("");
  const [filter, setFilter] = useState("");
  const [prompt, ask] = useState(null);
  const [notice, notify] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_API_URL) return publishedPreview();
      return apiRequest("cms", { signal: AbortSignal.timeout(5000) }).catch(publishedPreview);
    }
    let active = true;
    load().then(result => { if (active) setData(result); });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!dirty) return;
    function warn(e) { e.preventDefault(); }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(next, nextKey, location = "/services") {
    if (saving || (next === view && nextKey === key && location === place)) return;
    const run = () => navigate(next, nextKey, location);
    if (dirty) ask({ title: "Discard edits?", text: "Your unsaved changes will be lost.", action: "Discard", run });
    else run();
  }
  function navigate(next, nextKey, location) {
    if (view !== next) { search(""); setFilter(""); window.history.replaceState(null,"",next === "routes" ? "/admin/urls" : next === "history" ? "/admin/history" : next === "schedule" ? "/admin/schedule" : next === "industry" ? "/admin/pages/industry" : next === "pages" ? "/admin/pages/services" : "/admin"); }
    if (view===next && nextKey!==undefined && window.matchMedia("(max-width:800px)").matches) {
      requestAnimationFrame(()=>document.querySelector(".studio .editing")?.scrollIntoView({
        block:"start",behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"
      }));
    }
    setView(next);
    select(next === "pages" && !nextKey ? "/services/ui-ux-design" : nextKey);
    if (view !== next) setScope(next === "industry" ? "page" : "shared");
    if (next === "pages" || next === "industry") expand(true);
    setPlace(location);
    setDirty(false);
    notify(null);
  }
  async function save(action) {
    if (data.preview) return;
    setSaving(true);
    try {
      const updated = await postSettings(action.type === "restore" ? "/restore" : "", { ...action, revision: data.revision });
      setData(updated);
      if (action.country) select(updated.markets.find(m => m.name === action.country)?.slug);
      notify({ text: updated.changes.length ? "Draft saved. Review it in Publish changes." : "No changes pending." });
      setDirty(false);
    } catch (e) { notify({ error: true, text: e.message }); }
    finally { setSaving(false); }
  }
  const rows = data ? rowsFor(view, data) : [];
  const row = rows.find(r => r.key === key) || rows[0];
  const prefix = data?.rows.find(item => item.key === place)?.url;
  const standard = row?.title && row.key !== "/services/ai-generated-videos";
  const mode = scope === "service" && !standard ? "shared" : scope;
  const activeUrl = view === "pages" && !row?.title ? prefix : row?.title && place !== "/services"
    ? prefix + "/" + row.url.split("/").pop() : row?.url;
  const category = r => view === "routes" ? r.group : r.title ? "Services" : r.group;
  const deferredQuery = useDeferredValue(query);
  const bulk = editingPages && mode === "bulk";
  const candidates = bulk && !isIndustry ? rows.filter(r => r.title && r.key !== "/services/ai-generated-videos") : rows;
  const results = candidates.filter(r => (view==="routes" ? category(r)===row.group : !filter || category(r) === filter) &&
    [r.name,r.url,r.key,r.group,view === "pages" ? prefix : ""].join(" ").toLowerCase().includes(deferredQuery.toLowerCase().trim()));
  const folders = view==="routes" && row?.group==="Root folders";
  const singlePanel = folders || row?.key==="@redirects";
  const [SectionIcon, title, hint, Editor] = sections[view];
  if (!data) return <Loader/>;
  return <div className="studio min-h-screen [&_button]:cursor-pointer [&_button:disabled]:opacity-50">
    <div className="studio-header sticky top-0 z-40 flex min-h-13 flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-5 py-1.5 md:px-8">
      <Image src="/images/unnity-logo.png" alt="Unnity" width={745} height={417} className="h-auto w-[78px]" priority />
      <span className="hidden border-l border-slate-200 pl-5 text-slate-500 sm:inline">Site manager</span>
      {editingPages && <div className="editor-toolbar" ref={setToolbar}/>}
      <Publish buttonRef={publishButton} data={data} disabled={data.preview || dirty || saving} ask={ask} onComplete={(result, published) => {
        setData(result);
        if (published === "/schedule") { navigate("schedule"); notify({text:"Changes scheduled."}); return; }
        if (published === "/discard") navigate(view);
        notify({ text: published === "/publish" ? "Published locally. Rebuild and deploy to update production." : "Drafts discarded." });
      }}/>
    </div>
    <div className="studio-workspace lg:grid lg:min-h-[calc(100vh-57px)]" data-compact={collapsed}>
      <aside className="flex gap-1 border-r border-zinc-200 bg-[#f8f8f9] p-2 text-zinc-600 lg:block lg:p-3">
        <button type="button" className="workspace-toggle flex items-center gap-3 rounded-md px-3 py-2 text-[11px] font-semibold tracking-widest hover:bg-black/5 lg:my-3"
          aria-label={collapsed ? "Expand workspace" : "Collapse workspace"} aria-expanded={!collapsed}
          onClick={() => collapse(value => !value)}><PanelLeft size={17}/><span className="hidden lg:block">WORKSPACE</span></button>
        {Object.entries(sections).filter(([id])=>id !== "industry").map(([id,[Icon,label]]) => <Fragment key={id}><button data-nav={id} aria-label={label} title={label} aria-expanded={id === "pages" ? expanded : undefined}
          onClick={() => {
            if (id !== "pages") return change(id);
            if (collapsed) { collapse(false); expand(true); }
            else expand(!expanded);
          }} aria-pressed={id === "pages" ? editingPages : id === view}
          className="my-1 flex flex-1 flex-col items-center justify-center gap-2 rounded-xl px-2 py-2 text-xs font-medium hover:bg-black/5 aria-pressed:bg-[#eaeaec] aria-pressed:text-black lg:w-full lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-[13px]"><Icon size={18}/><span>{label}</span>
          {id === "pages" && <ChevronDown size={14} className={"editor-chevron " + (expanded ? "rotate-180" : "")}/>}</button>
          {id === "pages" && <nav className="editor-children" aria-label="Page Editor V1" inert={!expanded || collapsed}>
            <section>
              {[["pages","Services",BriefcaseBusiness],["industry","Industry",Building2]].map(([child,text,Symbol]) =>
                <button key={child} type="button" aria-current={view === child ? "page" : undefined}
                  onClick={()=>{ if (child !== view) change(child); }}>
                  <Symbol size={15}/>{text}
                </button>)}
            </section>
          </nav>}
        </Fragment>)}
        <div className="mt-12 hidden border-t border-zinc-200 p-3 pt-4 text-xs leading-5 text-zinc-500 lg:block">{data.preview ? "Preview mode" : <>Draft workspace<br/>Save edits here first. Publish changes when ready.</>}</div>
      </aside>
      <main data-view={view} className="mx-auto w-full max-w-[1330px] min-w-0 p-3 md:p-6">
        <div className="workspace-title"><SectionIcon size={24}/><div><h1 className="text-[23px] font-semibold tracking-tight">{editingPages ? "Page Editor V1 / " + (isIndustry ? "Industry" : "Services") : title}</h1>
        <p className="mt-0.5 mb-4 text-slate-500">{hint}</p></div></div>
        <Toast notice={notice} dismiss={notify}/>
        <Confirmation prompt={prompt} close={ask}/>
        {data.preview && <p role="status" className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">Preview only. The CMS is offline. Saving and publishing are disabled.</p>}
        {saving && <div className="studio-toast" data-open="true"><Loader compact label="Saving draft…"/></div>}
        {data && view === "history" && <ChangeHistory {...{data,ask,save,saving}}/>}
        {data && view === "schedule" && <Schedule data={data} refresh={setData} openEditor={()=>change("pages")} openPublish={()=>publishButton.current?.click()}/> }
        {row && view==="routes" && <UrlNavigation data={data} rows={rows} row={row} selected={key}
          choose={next=>{
            if (saving || next===key) return;
            const run=()=>{search("");setFilter("");navigate(view,next,"/services");};
            if (dirty) ask({title:"Discard edits?",text:"The unsaved URL will be lost.",action:"Discard",run});
            else run();
          }}/>}
        {row && (!folders || key===row.key) && <div className={singlePanel?"single-panel":"editor-layout"}>
          {!singlePanel &&
          <div className="page-picker">
            <div className="grid gap-2 border-b border-slate-100 p-3">
              {!editingPages && <strong className="picker-title"><Search size={17}/>{view==="markets"?"Countries":view==="routes" ? (row.group==="Location URLs"?"Select location":row.group==="Industry URLs"?"Select industry":row.group==="Service URLs"?"Select service":"Select page"):"Select page"}<span>{view==="markets" ? results.filter(item=>item.key).length : results.length}</span></strong>}
              {editingPages && <div className="editor-scope">
              <div className="editor-setting"><strong><Layers size={18}/>Apply changes to</strong>
                <Dropdown aria-label="Apply changes to" className={input} value={mode} onChange={e=>{
                  const value = e.target.value;
                  const run = () => {
                    if (value === "bulk") {
                      const example = isIndustry || standard ? row : rows.find(r=>r.title && r.key !== "/services/ai-generated-videos");
                      select(example.key);
                      setTargets([example.key]);
                      setPlace("/services");
                      search(""); setFilter("");
                    }
                    setScope(value); setDirty(false);
                  };
                  if (dirty) ask({ title:"Discard edits?", text:"Save your changes before switching templates or discard the current edits.", action:"Discard", run });
                  else run();
                }}>
                  <option value="shared">{isIndustry ? "All industries" : "Shared template"}</option>
                  {standard && <option value="service">This service · all cities</option>}
                  <option value="bulk">{isIndustry ? "Selected industries" : "Selected services"}</option>
                  <option value="page">{isIndustry ? "This industry only" : "This page only"}</option>
                </Dropdown>
              <p>{bulk ? (isIndustry ? "Choose industries below." : "Standard services in all cities. The directory and AI video page use separate templates.") : isIndustry ? (mode === "page" ? "Only " + row.name + " will change." : "Applies to all " + rows.length + " industries unless overridden.") : mode === "page" ? "Only the selected page will change." : mode === "service" ? "This service will change in every city." : "All pages using this template will change."}</p></div>
              {!isIndustry && <div className="page-location" inert={mode !== "page"}>
                <div className="overflow-hidden">
                <div className="editor-setting"><strong><MapPin size={18}/>Page location</strong>
                <Dropdown aria-label="Location" className={input} value={place} onChange={e => change(view,row.key,e.target.value)}>
                  {data.locations.map(l => <option key={l.prefix} value={l.prefix}>{l.country} / {l.city}</option>)}
                </Dropdown>
                  <p>Choose the city you want to edit.</p>
                </div>
                </div>
              </div>}
              </div>}
              {editingPages && <strong className="mt-2 flex items-center gap-2 text-[15px] font-semibold"><Search size={17}/>{bulk ? targets.length + " selected" : isIndustry ? "Industries (" + results.length + ")" : "Find a page"}</strong>}
              <input className={input} type="search" aria-label="Search pages" placeholder={view==="markets" ? "Search countries" : isIndustry ? "Search industries" : view==="routes" ? "Search by name or URL" : "Find a page or URL"} value={query} onChange={e => search(e.target.value)}/>
              {!isIndustry && view !== "routes" && view !== "markets" && <Dropdown className={input} aria-label="Page type" value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="">All pages ({candidates.length})</option>{[...new Set(candidates.map(category))].map(g => <option key={g}>{g}</option>)}
              </Dropdown>}
              {bulk && <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                <button type="button" disabled={saving || !results.length} className="text-violet-800" onClick={()=>setTargets([...new Set([...targets,...results.map(r=>r.key)])])}>Select all shown ({results.length})</button>
                <button type="button" disabled={saving || !targets.length} onClick={()=>setTargets([])}>Clear all</button>
              </div>}
            </div>
            <div className="page-list max-h-32 overflow-y-auto p-1.5 md:max-h-[max(260px,calc(100vh-285px))]">
              {results.map(r => bulk ? <label key={r.key} className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 hover:bg-zinc-50 has-checked:bg-violet-50">
                <input type="checkbox" disabled={saving} checked={targets.includes(r.key)} aria-label={r.name}
                  className="size-4 shrink-0 accent-violet-700"
                  onChange={e=>setTargets(e.target.checked ? [...targets,r.key] : targets.filter(t=>t!==r.key))}/>
                <span className="min-w-0 font-medium">{r.name}<span className="block truncate text-xs font-normal text-zinc-500">{r.url}</span></span>
              </label> : <button key={r.key} onClick={() => change(view,r.key,view === "pages" ? place : "/services")} aria-pressed={r.key === row.key}
                className="block w-full rounded-lg px-3 py-2 text-left font-medium hover:bg-zinc-50 aria-pressed:bg-[#f0edff] aria-pressed:text-violet-800">
                {r.name}<span className="mt-0.5 block truncate text-[11px] font-normal text-zinc-500">{view === "pages" ? prefix + (r.title ? "/" + r.url.split("/").pop() : "") : r.url}</span></button>)}
              {!results.length && <p className="p-4">No matches</p>}
            </div>
          </div>}
          <div key={view + row.key} className="editing min-w-0 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm md:px-6 md:py-5">
            <div className="panel-category">{bulk ? "Example page" : folders ? "Rename folder" : row.group || "Locations"}</div>
            <div className="mt-1 flex items-center justify-between gap-2"><h2 className="text-xl font-semibold tracking-tight wrap-anywhere">{row.name}</h2>
            {!row.folder && row.url?.startsWith("/") && <a href={activeUrl} target="_blank" rel="noreferrer" aria-label="Open page" className="rounded-lg border border-slate-200 p-2"><ArrowUpRight size={17}/></a>}</div>
            <p className="panel-path">{activeUrl}</p>
            <fieldset disabled={saving || (data.preview && view !== "seo")} onInput={e => { if (!data.preview && e.target.name) { setDirty(true); notify(null); } }}>
              <Editor targets={bulk ? candidates.filter(r=>targets.includes(r.key)) : null} scope={bulk ? (isIndustry ? "page" : "service") : mode} key={[row.key,place,mode,data.revision].join(":")} {...{ data,row,place,save,ask,setDirty,toolbar,saving }} choose={p => change(view,row.key,p)}/>
            </fieldset>
          </div>
        </div>}
      </main>
    </div>
  </div>;
}

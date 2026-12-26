import { fieldName, sectionTitle } from "./fieldLabels";
import Dropdown from "./Dropdown";
import { editablePattern, interpolate, variablesFor } from "@/lib/service-template.mjs";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import {
  Undo2,
  X,
  Redo2,
  History,
  ChevronDown,
  Save,
  RotateCcw,
} from "lucide-react";
import { apiRequest } from "@/lib/api.mjs";
import Loader from "./Loader";

export default function PageEditor(props) {
  const { row, place, data, scope } = props;
  const path = row.group === "Industries" ? row.key : place + (row.title ? row.key.slice("/services".length) : "");
  const [page, setPage] = useState(null);
  const [error, fail] = useState("");
  useEffect(() => {
    if (data.preview) return;
    const controller = new AbortController();
    apiRequest("cms/page?scope=" + scope + "&path=" + encodeURIComponent(path), {
      signal: controller.signal,
    })
      .then((result) => {
        if (result.revision !== data.revision)
          throw new Error("Settings changed. Reload the dashboard.");
        setPage(result);
      })
      .catch((e) => {
        if (!controller.signal.aborted) fail(e.message);
      });
    return () => controller.abort();
  }, [path, data.revision, scope, data.preview]);
  if (data.preview) return <div className="grid gap-3 py-4">
    <label>Page name<input className="block w-full rounded-lg border p-3" readOnly value={row.name}/></label>
    {row.description && <label>Summary<textarea className="block w-full rounded-lg border p-3" readOnly rows={4} value={row.description}/></label>}
    <p>Editable page sections require the CMS.</p>
  </div>;
  if (error) return <p role="alert">{error}</p>;
  if (!page)
    return (
      <div className="py-16">
        <Loader compact label="Preparing page sections…" />
      </div>
    );
  return <ContentForm {...props} path={path} page={props.targets ? {...page, edits:{}, published:{}} : page} />;
}

function equal(a, b) {
  return (
    Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every((k) => a[k] === b[k])
  );
}

function ContentForm({ targets, page, path, save, ask, setDirty, toolbar, saving, scope, data, row, place }) {
  const [example, setExample] = useState(row.key);
  const [cityPath, setCityPath] = useState(place);
  const services = data.rows.filter(r => r.title && r.key !== "/services/ai-generated-videos");
  const standard = services.some(r => r.key === row.key);
  const exampleRow = services.find(r=>r.key===example) || row;
  const city = data.locations.find(l=>l.prefix===cityPath);
  const industry = page.variables.industry;
  const vars = industry ? page.variables : variablesFor(exampleRow.key.split("/").pop(), standard ? exampleRow.name : page.variables.service,
    cityPath === "/services" ? undefined : city.city,
    city.market === "united-arab-emirates" ? "UAE" : city.country, exampleRow.url);
  const target = targets ? targets.length + (industry ? " industries selected" : " services selected across all cities") : industry ? (scope === "page" ? "Only " + industry : "All industries") : scope === "page" ? "Only this page" : scope === "service" ? row.name + " · all locations" :
    standard ? "All " + services.length + " standard services · all locations" : row.name + " · all locations";
  const [section, select] = useState(0);
  const [fields, setFields] = useState(page.edits);
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);
  const [versions, setVersions] = useState(null);
  const [failed, setFailed] = useState(false);
  const lastKey = useRef("");
  const all = page.sections.flatMap((s) => s.fields);
  const defaults = Object.fromEntries(all.map((f) => [f.key, f.value]));
  const visibleCopy = { ...defaults, ...page.current };
  const changed = (key) =>
    fields[key] !== page.published[key];
  const count = all.filter((f) => changed(f.key)).length;
  function apply(values, i = section) {
    setFields(values);
    select(i);
    setDirty(!equal(values, page.edits));
  }
  function update(values, key = "") {
    if (!key || key !== lastKey.current)
      setPast([...past.slice(-59), { fields, section }]);
    lastKey.current = key;
    setFuture([]);
    apply(values);
  }
  function move(undo) {
    const queue = undo ? past : future;
    if (!queue.length) return;
    const target = queue.at(-1);
    lastKey.current = "";
    (undo ? setPast : setFuture)(queue.slice(0, -1));
    (undo ? setFuture : setPast)([
      ...(undo ? future : past),
      { fields, section },
    ]);
    apply(target.fields, target.section);
  }
  function edit(key, value) {
    const next = { ...fields };
    if (value === "") delete next[key];
    else next[key] = value;
    update(next, key);
  }
  async function history() {
    if (versions) {
      setVersions(null);
      return;
    }
    setFailed(false);
    setVersions("loading");
    try {
      setVersions(
        await apiRequest("cms/history?path=" + encodeURIComponent(page.key)),
      );
    } catch {
      setVersions(null);
      setFailed(true);
    }
  }
  function restore(values) {
    ask({
      title: "Restore this version?",
      text: "Replace this page’s edits in the editor. Save & Continue to keep the draft.",
      action: "Restore",
      run: () => {
        update(
          Object.fromEntries(
            Object.entries(values).filter(([k]) => Object.hasOwn(defaults, k)),
          ),
        );
        setVersions(null);
      },
    });
  }
  const bulkDisabled = Boolean(targets && (!targets.length || !Object.values(fields).some(v=>v.trim())));
  const current = page.sections[section];
  return (
    <form
      className="page-content"
      onSubmit={(e) => {
        e.preventDefault();
        const replacements = Object.fromEntries(Object.entries(fields).filter(([,v])=>v.trim()));
        if (targets) {
          if (!targets.length || !Object.keys(replacements).length) return;
          ask({
            title:"Save bulk draft?",
            text:<span className="block max-h-[45vh] overflow-auto">
              Replace {Object.keys(replacements).length} field(s) on {targets.length} {industry ? "industry pages" : "services across all cities"}. Other fields stay unchanged.
              <span className="mt-3 block border-t border-zinc-200 pt-2">{targets.map(t=>t.name).join(", ")}</span>
            </span>,
            action:"Save draft",
            run:()=>save({type:"bulk",paths:targets.map(t=>t.key),fields:replacements}),
          });
          return;
        }
        save({
          type: "page",
          path, scope,
          fields: replacements,
        });
      }}
      onKeyDown={(e) => {
        if (
          (e.ctrlKey || e.metaKey) &&
          ["z", "y"].includes(e.key.toLowerCase())
        ) {
          e.preventDefault();
          move(e.key.toLowerCase() === "z" && !e.shiftKey);
        }
      }}
    >
        {toolbar && createPortal(
          <div className="edit-controls" role="group" aria-label="Editing history"
            onKeyDown={e => { if (e.key === "Escape") { setVersions(null); setFailed(false); } }}>
            <button type="button" title="Undo (Ctrl+Z)" disabled={saving || !past.length} onClick={() => move(true)}>
              <Undo2 size={18}/> Undo
            </button>
            <button type="button" title="Redo (Ctrl+Shift+Z)" disabled={saving || !future.length} onClick={() => move(false)}>
              <Redo2 size={18}/> Redo
            </button>
            {!targets && <button type="button" aria-expanded={Boolean(versions)} disabled={saving} onClick={history}>
              <History size={18}/> Versions <ChevronDown size={14}/>
            </button>}
            {(versions || failed) && <div className="version-menu">
              <div className="flex items-center justify-between">
                <b>Page version history</b>
                <button type="button" aria-label="Close versions" onClick={() => {setVersions(null);setFailed(false);}}><X size={16}/></button>
              </div>
              <p className="mb-3 text-xs text-zinc-500 wrap-anywhere">{target}</p>
              {failed && <p role="alert">Could not load versions. Please retry.</p>}
              {versions === "loading" && <Loader compact label="Loading versions…"/>}
              {Array.isArray(versions) && <>
                <div className="flex items-center justify-between border-t border-zinc-100 py-2">Current published copy
                  <button type="button" onClick={() => restore(page.published)}>Restore</button>
                </div>
                {versions.map(v => <div key={v.version} className="flex items-center justify-between border-t border-zinc-100 py-2">
                  {v.label} · {new Date(v.archived).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})}
                  <button type="button" onClick={() => restore(v.fields)}>Restore</button>
                </div>)}
                {!versions.length && <p className="text-xs text-zinc-500">Previous versions appear after the first published edit.</p>}
              </>}
            </div>}
          </div>, toolbar)}
      <div className="mt-4 rounded-md border border-violet-100 bg-violet-50/60 p-3">
        <b className="text-violet-900">{target}</b>
        <p className="mt-1 text-xs leading-5 text-zinc-600">{targets ? "Only filled replacements apply. Empty fields keep the existing text on each page. Use placeholders for names." : industry ? "Only edited fields change. Individual industry edits take priority over shared text." : "Only edited fields change. Service and city overrides take priority. Cards and FAQs match by position where present."}</p>
        {!industry && scope !== "page" && <div className="mt-3 border-t border-violet-100 pt-3">
          <strong className="text-sm font-semibold">Preview examples</strong>
          <p className="mb-2 text-xs text-zinc-600">These selections only change the sample text below.</p>
          <div className="flex flex-wrap gap-2">
          {scope === "shared" && standard && <Dropdown aria-label="Example service" className="min-w-0 flex-1 rounded border bg-white p-2" value={example} onChange={e=>setExample(e.target.value)}>
            {services.map(r=><option key={r.key} value={r.key}>{r.name}</option>)}
          </Dropdown>}
          <Dropdown aria-label="Example city" className="min-w-0 flex-1 rounded border bg-white p-2" value={cityPath} onChange={e=>setCityPath(e.target.value)}>
            {data.locations.map(l=><option key={l.prefix} value={l.prefix}>{l.country} / {l.city}</option>)}
          </Dropdown>
          </div>
        </div>}
      </div>
      <section className="section-picker" aria-label="Page sections">
      <header>
        <strong>Page sections · {page.sections.length}</strong>
        <span className="text-xs text-zinc-600">{count} fields changed</span>
      </header>
      <div className="grid gap-1.5 p-3 sm:grid-cols-2">
        {page.sections.map((s, i) => (
          <button
            type="button"
            key={s.name}
            aria-pressed={i === section}
            onClick={() => select(i)}
          >
            <span className="text-zinc-400">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="line-clamp-2">{sectionTitle(s,visibleCopy)}</span>
            <span className="ml-auto">
              {s.fields.some((f) => changed(f.key)) ? "●" : s.fields.length}
            </span>
          </button>
        ))}
      </div>
      </section>
      <div key={section} className="tab-panel copy-section">
        <div className="copy-section-title"><small>{current.name} · {current.fields.length} fields</small>
        <h3>{sectionTitle(current,visibleCopy)}</h3>
        <p>
          {targets ? "The published text is an example. Enter only the fields you want to replace across the selection." : "Use existing text to start with the current template. Insert a value to personalize it for each page. Leave the field empty to inherit the default."}
        </p></div>
        {current.fields.map(({ key, label, value }, index) => {
          const published = page.current[key] ?? value;
          const base = page.inherited[key] ?? value;
          const pattern = editablePattern(base, page.variables);
          const preview = interpolate(fields[key] ?? pattern, vars);
          const tokens = industry ? ["industry","slug"] : row.title ? ["service","city","country","slug"] : ["city","country"];
          const tokenLabels = { industry:"Industry name", service:"Service name", city:"City", country:"Country", slug:"URL slug" };
          const existing = targets ? editablePattern(published, page.variables) : page.published[key] || pattern;
          const name = industry ? label : fieldName({key,label}, visibleCopy);
          const pair = key.match(/^(faq|solution|scope|step|reason|filmStep|case|film)\d+Title$/);
          const isStart = Boolean(pair || key.endsWith("Name") || key === "signal0");
          return (
            <section key={key} data-start={isStart} className="copy-card" aria-labelledby={"label-"+key} data-edited={changed(key)}>
              <div className="copy-card-heading">
                <span>{String(index+1).padStart(2,"0")}</span>
                <label id={"label-"+key} htmlFor={"field-" + key}>{name}</label>
                <span className="copy-level">{changed(key) ? "Edited" : targets ? "Unchanged" : fields[key] ? "Custom" : "Inherited"}</span>
                {changed(key) && (
                  <button type="button" onClick={() => edit(key, page.published[key] || "")}>
                    <RotateCcw size={12} /> Revert
                  </button>
                )}
              </div>
              <div className="copy-pair">
                <div className="copy-original">
                  <small>Published · {industry || page.variables.city}</small>
                  {published}
                </div>
                <div className="copy-input">
                  <small>
                    {changed(key) ? "Replacement · edited" : "Replacement"}
                  </small>
                  <textarea
                    id={"field-" + key}
                    aria-label={name}
                    className="block w-full resize-y"
                    rows={Math.min(
                      9,
                      Math.max(2, Math.ceil(published.length / 39)),
                    )}
                    maxLength={5000}
                    value={fields[key] ?? ""}
                    placeholder="Write a replacement or use existing text"
                    onChange={(e) => edit(key, e.target.value)}
                    onBlur={() => {
                      lastKey.current = "";
                    }}
                  />
                </div>
              </div>
              <div className="copy-tools">
                <button type="button" disabled={fields[key]===existing} onClick={()=>{
                  edit(key,existing);
                  document.getElementById("field-"+key).focus();
                }}>Use existing text</button>
                <Dropdown aria-label={"Insert a value into "+name} value="" onChange={event=>{
                  const el=document.getElementById("field-"+key);
                  const start=el.selectionStart;
                  const tag="{{"+event.target.value+"}}";
                  edit(key,el.value.slice(0,start)+tag+el.value.slice(el.selectionEnd));
                  requestAnimationFrame(()=>{el.focus();el.setSelectionRange(start+tag.length,start+tag.length);});
                }}>
                  <option disabled value="">＋ Insert a value</option>
                  {tokens.map(token=><option key={token} value={token}>{tokenLabels[token]} — {vars[token]}</option>)}
                </Dropdown>
              </div>
              {fields[key]?.includes("{{area}}") && <p className="copy-hint">Area shows Delhi NCR on the default page and the city name elsewhere.</p>}
              {fields[key] && <div className="copy-preview bg-emerald-50 p-3 wrap-anywhere"><small>Template preview · {industry || vars.service + " / " + vars.city}</small>{preview}</div>}
              {page.overrides[key] && <p className="copy-hint text-amber-800">A more specific edit applies to {industry || page.variables.service + " in " + page.variables.city} — {page.overrides[key]}</p>}
            </section>
          );
        })}
      </div>
      <div className="editor-save-bar" role="group" aria-label="Page actions">
        <div className="save-context">
          <strong>{targets ? target : row.name}</strong>
          <span>Section {section+1} of {page.sections.length} · {count} {count===1?"field":"fields"} changed</span>
        </div>
        {section + 1 < page.sections.length && (
          <button
            type="button"
            onClick={() => {
              select(section + 1);
              document
                .querySelector(".page-content")
                .scrollIntoView({ block: "start" });
            }}
          >
            Next<span> section</span> <ChevronDown size={14} />
          </button>
        )}
        <button type="submit" disabled={saving || bulkDisabled} className="bg-zinc-900 text-white">
          <Save size={15} /> {targets ? "Review bulk draft" : "Save & Continue"}
        </button>
      </div>
    </form>
  );
}

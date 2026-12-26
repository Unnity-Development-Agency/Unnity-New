import SeoTools, { cleanOptions, schemaField } from "./SeoTools";
import Dropdown from "./Dropdown";
import { useState } from "react";
import { Save, Search, Share2, ScanSearch, Braces, Globe2 } from "lucide-react";
import { site } from "../site";

export const input =
  "block w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 font-normal outline-violet-500 placeholder:text-slate-400";
const label = "my-3 grid gap-1.5 font-medium";
const tabs = [
  [Search, "Search"],
  [Share2, "Social"],
  [ScanSearch, "Indexing"],
  [Braces, "Schema"],
  [Globe2,"GEO"],
  [ScanSearch,"AEO"],
];
function Actions({ reset, disabled }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
      {reset && (
        <button
          type="button"
          onClick={reset}
          className="text-zinc-500 hover:underline"
        >
          Restore defaults
        </button>
      )}
      <button disabled={disabled} className="ml-auto flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700">
        <Save size={16} />
        Save &amp; Continue
      </button>
    </div>
  );
}

export function SeoEditor({ data, row, place, choose, save, ask, setDirty }) {
  const [tab, setTab] = useState("Search");
  const service = Boolean(row.title);
  const path = service ? place + row.key.slice("/services".length) : row.key;
  const fields = data.seo[path] || {};
  const location = data.locations.find((l) => l.prefix === place);
  const prefix = data.rows.find((r) => r.key === place).url;
  const url =
    site.url + (service ? prefix + "/" + row.url.split("/").pop() : row.url);
  const [options,setOptions] = useState(()=>{
    const selected = Object.fromEntries(Object.entries(fields).filter(([key])=>schemaField(key)||["questions","summary","sourceName","sourceUrl"].includes(key)));
    if (selected.schemaName && !selected.schemaMode) selected.schemaMode="custom";
    return selected;
  });
  const [live,setLive] = useState(()=>Object.fromEntries(Object.entries(fields).filter(([key])=>!(key in options))));
  function update(values) { setOptions(values); setDirty(true); }
  const [title, setTitle] = useState(fields.title || "");
  const [description, setDescription] = useState(fields.description || "");
  const fallback =
    path === "/"
      ? site.title
      : service && place !== "/services"
        ? row.name + " in " + location.city
        : row.title || row.name;
  const snippet =
    path === "/"
      ? site.description
      : row.description?.replaceAll(
          "Delhi NCR",
          location.city === "Delhi" ? "Delhi NCR" : location.city,
        );
  const display = (title || fallback) + (path === "/" ? "" : " | " + site.name);
  const saveDraft = (values) =>
    save({
      type: "seo",
      key: row.key,
      location: service ? place : undefined,
      fields: values,
    });
  function readForm(form) {
    const values = {};
    for (const [key, value] of new FormData(form)) {
      if (value.trim())
        values[key] = ["snippetLimit","videoPreview"].includes(key) ? Number(value) : ["index", "follow","sitemap","noTranslate","noImageIndex"].includes(key)
          ? value === "true"
          : value.trim();
    }
    return values;
  }
  function submit(e) {
    e.preventDefault();
    if (options.questions?.some(pair=>pair.some(v=>!v.trim()))) {
      setTab("AEO");
      return ask({title:"Complete the answer",text:"Fill both fields or remove the empty question.",action:"Review",run:()=>{}});
    }
    saveDraft({...readForm(e.currentTarget),...cleanOptions(options)});
  }
  function field(name, text, placeholder, type = "text") {
    return (
      <label className={label}>
        {text}
        <input
          className={input}
          type={type}
          name={name}
          defaultValue={fields[name]}
          placeholder={placeholder}
        />
      </label>
    );
  }
  return (
    <form
      onSubmit={submit}
      onInput={e=>setLive(readForm(e.currentTarget))}
      onInvalidCapture={(e) =>
        setTab(
          e.target.closest(".seo-tools") ? tab : e.target.name === "image"
            ? "Social"
            : ["canonical","snippetLimit","videoPreview"].includes(e.target.name)
              ? "Indexing"
              : "Search",
        )
      }
    >
      {service && (
        <label className={"studio-location " + label}>
          Location
          <Dropdown
            className={input}
            value={place}
            onChange={(e) => choose(e.target.value)}
          >
            {data.locations.map((l) => (
              <option value={l.prefix} key={l.prefix}>
                {l.country} / {l.city}
              </option>
            ))}
          </Dropdown>
        </label>
      )}
      <div className="seo-tabs" aria-label="SEO settings">
        {tabs.map(([Icon, name]) => (
          <button
            type="button"
            key={name}
            aria-pressed={tab === name}
            onClick={() => setTab(name)}
          >
            <Icon size={15} />
            {name}
          </button>
        ))}
      </div>
      {data.preview ? (["Schema", "GEO", "AEO"].includes(tab) && <p className="seo-box">These settings require the CMS.</p>) : <SeoTools {...{path,tab,options,update,ask}} revision={data.revision} live={{...live,title,description}}/>}
      <div className="tab-panel" hidden={tab !== "Search"}>
        <label className={label}>
          <span>
            Search title{" "}
            <small className="float-right text-slate-500">
              {display.length} / 60
            </small>
          </span>
          <input
            name="title"
            className={input}
            maxLength={150}
            placeholder={fallback}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className={label}>
          <span>
            Meta description{" "}
            <small className="float-right text-slate-500">
              {(description || snippet || "").length} / 160
            </small>
          </span>
          <textarea
            className={input}
            rows={2}
            maxLength={500}
            name="description"
            placeholder={snippet || "Use the default page description"}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <div className="my-4 rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 wrap-anywhere">
          <div className="mb-3 text-[11px] font-semibold tracking-widest text-slate-500">
            SEARCH PREVIEW · ESTIMATE
          </div>
          <div className="flex items-center gap-2">
            <Globe2 size={18} />
            <small className="wrap-anywhere">{url}</small>
          </div>
          <div className="my-1 text-[17px] text-[#1a0dab]">{display}</div>
          <p className="text-slate-600">
            {description ||
              snippet ||
              "Page description inherited from the template."}
          </p>
        </div>
        {field("keywords", "Keywords", "Comma separated")}
      </div>
      <div className="tab-panel" hidden={tab !== "Indexing"}>
        <h3>Search engine access</h3>
        <p>
          Set a preferred URL and control how search engines handle this page.
        </p>
        {field("canonical", "Canonical URL", url, "url")}
        <div className="grid gap-3 sm:grid-cols-2">
          {["index", "follow"].map((k) => (
            <label key={k} className={label}>
              {k === "index" ? "Allow indexing" : "Follow links"}
              <Dropdown
                name={k}
                className={input}
                defaultValue={String(fields[k] ?? "")}
              >
                <option value="">Inherit</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </Dropdown>
            </label>
          ))}
        </div>
        <div className="seo-box">
          <strong>Search previews and sitemap</strong>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["sitemap","Include in sitemap"],["noImageIndex","Prevent image indexing"],["noTranslate","Prevent translation"]].map(([key,name])=>
              <label key={key} className={label}>{name}<Dropdown name={key} className={input} defaultValue={String(fields[key]??"")}>
                <option value="">Inherit</option><option value="true">Yes</option><option value="false">No</option>
              </Dropdown></label>)}
            <label className={label}>Image preview<Dropdown name="imagePreview" className={input} defaultValue={fields.imagePreview||""}>
              <option value="">Inherit</option><option value="none">None</option><option value="standard">Standard</option><option value="large">Large</option>
            </Dropdown></label>
            {[["snippetLimit","Text snippet (characters)",10000],["videoPreview","Video preview (seconds)",3600]].map(([key,name,max])=>
              <label key={key} className={label}>{name}<input className={input} type="number" name={key} min={-1} max={max} defaultValue={fields[key]} placeholder="Inherit"/></label>)}
          </div>
          <p>Use -1 for no limit or 0 to disable the preview. Noindex and other canonical URLs take priority over sitemap inclusion.</p>
        </div>
      </div>
      <div className="tab-panel" hidden={tab !== "Social"}>
        <h3>Social sharing</h3>
        <p>
          Customize Open Graph and X cards. Blank fields use the page defaults.
        </p>
        {field("socialTitle", "Social title", display)}
        {field(
          "socialDescription",
          "Social description",
          description || snippet,
        )}
        {field("image", "Social image URL", "https://…", "url")}
        {field("imageAlt","Image alt text","Describe the social image")}
        <label className={label}>X card<Dropdown name="card" className={input} defaultValue={fields.card||""}>
          <option value="">Inherit</option><option value="summary">Summary</option><option value="summary_large_image">Large image</option>
        </Dropdown></label>
      </div>
      <Actions disabled={data.preview} reset={tab==="Schema" ? undefined : () => {
          ask({
            title: "Restore defaults?",
            text: "Remove all custom SEO settings for this page.",
            action: "Restore",
            run: () => saveDraft({}),
          });
        }}
      />
    </form>
  );
}

export function MarketEditor({ row, save }) {
  const [cities, setCities] = useState("");
  const names = cities
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({
          type: "location",
          market: row.key || undefined,
          country: e.currentTarget.elements.country?.value.trim(),
          cities: names,
        });
      }}
    >
      {row.cities && <h3 className="market-title">Existing cities ({row.cities.length})</h3>}
      <div className="market-cities flex flex-wrap gap-2">
        {row.cities?.map((city) => (
          <span className="rounded-lg bg-violet-50 px-3 py-1.5" key={city}>
            {city}
          </span>
        ))}
      </div>
      {!row.key && (
        <label className={label}>
          Country
          <input
            className={input}
            name="country"
            required
            placeholder="Canada"
          />
        </label>
      )}
      <label className={label}>
        Add cities
        <textarea
          className={input}
          name="cities"
          required
          rows={4}
          value={cities}
          onChange={(e) => setCities(e.target.value)}
          placeholder="Toronto, Calgary, Ottawa, Vancouver"
        />
      </label>
      <p className="my-5 text-slate-600">
        Separate cities with commas or new lines. New countries require four
        distinct cities. Each city gets a directory and all services.
      </p>
      <Actions />
    </form>
  );
}

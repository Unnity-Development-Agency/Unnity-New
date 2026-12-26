import { sourceFor, validateSeo, inspectPage } from "./seo.js";
import { entries, history, flushHistory, listHistory, restoreEntry } from "./history.js";
import { resolveCopy } from "../../../src/lib/service-template.mjs";
import { template, pageContext } from "./templates.js";
import { isDeepStrictEqual } from "node:util";
import { randomUUID } from "node:crypto";
import express from "express";
import { z } from "zod";
import mongoose from "mongoose";
import { readFile, rename, writeFile } from "node:fs/promises";
import { catalog, validate, checkRoutes } from "./catalog.js";
import { slugify } from "../../../src/lib/paths.mjs";

const file = new URL("../../../src/lib/published.json", import.meta.url);
const local = async () => JSON.parse(await readFile(file, "utf8"));
const collection = () => mongoose.connection.db.collection("site_settings");
async function publish(state) {
  const temp = new URL("published.json.tmp", file);
  await writeFile(temp, JSON.stringify(state, null, 2) + "\n");
  await rename(temp, file);
}
export async function restore() {
  const stored = await collection().findOne({ _id: "cms" });
  await flushHistory(stored);
  const snapshot = await local();
  if (stored?.content.revision > snapshot.revision) await publish(stored.content);
  return stored || { revision: snapshot.revision, content: snapshot };
}

const slug = z
  .string()
  .max(90)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const name = z
  .string()
  .trim()
  .max(70)
  .regex(/^[\p{L}][\p{L} .'-]*$/u)
  .refine((v) => Boolean(slugify(v)));
const url = z.url({ protocol: /^https?$/ }).max(1800);
const fields = z
  .strictObject({
    title: z.string().max(150),
    description: z.string().max(500),
    keywords: z.string().max(600),
    canonical: url,
    socialTitle: z.string().max(180),
    socialDescription: z.string().max(500),
    image: url,
    index: z.boolean(),
    follow: z.boolean(),
    schemaName: z.string().max(150),
    schemaMode: z.enum(["custom","disabled"]),
    schemaDescription: z.string().max(500),
    schemaProvider: z.string().max(150),
    schemaCategory: z.string().max(150),
    schemaArea: z.string().max(400),
    schemaFaq:z.boolean(), schemaList:z.boolean(), schemaBreadcrumb:z.boolean(),
    schemaOffers:z.boolean(), schemaVideos:z.boolean(),
    videoDates:z.record(z.string(),z.iso.date().refine(d=>Date.parse(d)<=Date.now())),
    questions:z.array(z.tuple([z.string().trim().min(1).max(240),z.string().trim().min(1).max(1600)])).max(5),
    summary:z.string().max(600), sourceName:z.string().max(150), sourceUrl:url,
    imageAlt:z.string().max(300), card:z.enum(["summary","summary_large_image"]),
    imagePreview:z.enum(["none","standard","large"]),
    snippetLimit:z.coerce.number().int().min(-1).max(10000),
    videoPreview:z.coerce.number().int().min(-1).max(3600),
    sitemap:z.boolean(), noTranslate:z.boolean(), noImageIndex:z.boolean(),
  })
  .partial();
const pageFields = z.record(z.string().regex(/^[a-zA-Z0-9-]+$/),z.string().trim().min(1).max(5000));
const redirectPath = z.string().max(600).regex(/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/);
const schema = z.discriminatedUnion("type", [
  z.object({ type:z.literal("page"), path:z.string().max(600), scope:z.enum(["page","service","shared"]).default("page"), fields:pageFields }),
  z.object({ type:z.literal("bulk"), paths:z.array(z.string().max(600)).min(1).max(100), fields:pageFields }),
  z.object({ type:z.literal("redirect"),source:redirectPath,target:z.union([redirectPath,z.literal("/"),z.null()]) }),
  z.object({ type: z.literal("rename"), key: z.string(), slug }),
  z.object({
    type: z.literal("seo"),
    key: z.string(),
    location: z.string().optional(),
    fields,
  }),
  z.object({
    type: z.literal("location"),
    market: slug.optional(),
    country: name.optional(),
    cities: z.array(name).min(1).max(100),
  }),
]);

export const cms = express.Router();

cms.get("/seo", async (req,res)=>{
  const {path} = req.query;
  if (typeof path !== "string" || path.length>600 || !/^\/[a-z0-9/-]*$/.test(path))
    return res.status(400).json({error:"Invalid page."});
  const {content,draft,revision} = await restore();
  const source = sourceFor(draft || content,path);
  if (!source) return res.status(404).json({error:"Page not found."});
  const published = sourceFor(content,path);
  let report;
  if (published) {
    try { report = await inspectPage(published,content.seo[path]||{}); }
    catch { report = {error:"Could not check the published page. Check the local frontend on port 3000 and retry."}; }
  } else report = {error:"This new location is only in the draft. Check again after publishing."};
  res.json({source,report,revision,noindex:process.env.SITE_NOINDEX==="true"});
});

function differences(base, draft) {
  const labels = { pages:"Content", seo: "SEO", routes: "URL", markets: "Location", redirects:"Redirect" };
  return Object.keys(labels).flatMap(group =>
    [...new Set([...Object.keys((base[group] || {})), ...Object.keys((draft[group] || {}))])]
      .filter(key => !isDeepStrictEqual((base[group] || {})[key], (draft[group] || {})[key]))
      .map(key => labels[group] + " · " + key.replace("/industry/@shared","All industries").replace("/services/@shared","All standard services · all locations").replace("/services/@directory","Directory · all locations").replace("/services/@films","Film page · all locations").replace("/services/@service/","All locations · "))
  );
}

function workspace({ revision, content, draft, jobs = [] }) {
  return {
    jobs: jobs.map(({ id, at, status, changes, finished }) => ({ id, at, status, changes, finished })),
    ...catalog(draft || content),
    pages: undefined,
    revision,
    publishedRevision: content.revision,
    changes: draft ? differences(content, draft) : [],
  };
}

function validateBulk(state, { paths, fields }) {
  if (!Object.keys(fields).length) return "Enter a replacement before saving.";
  const industry = paths[0].startsWith("/industry/");
  const eligible = new Map(catalog(state).rows.filter(row => industry
    ? row.group === "Industries"
    : row.title && row.key !== "/services/ai-generated-videos"
  ).map(row => [row.key,row.name]));
  for (const path of new Set(paths)) {
    if (!eligible.has(path)) return "Choose pages from the same template.";
    const error = validatePage(state, { path, fields, scope:industry ? "page" : "service", bulk:true });
    if (error) return eligible.get(path) + " — " + error;
  }
}

function validatePage(state, { path, fields, scope, bulk }) {
  const context = pageContext(state,path,scope);
  if (!context) return "Unknown template.";
  const {key} = context;
  const sections = template(state, path);
  if (!sections) return "Unknown service or location.";
  const defaults = new Map(sections.flatMap(section => section.fields.map(f => [f.key,f.value])));
  const missing = Object.keys(fields).find(k => !defaults.has(k));
  if (missing) return bulk ? "Missing field " + missing + ". Remove this selection or skip that field." : "This template has changed. Reload before saving.";
  const industry = path.startsWith("/industry/");
  const tokens = industry ? /{{\s*(industry|slug)\s*}}/g : /{{\s*(service|city|area|country|slug)\s*}}/g;
  if (Object.values(fields).some(text => /{{|}}/.test(text.replace(tokens,""))))
    return industry ? "Use industry or slug." : "Unknown placeholder. Use service, city, country, area or slug.";
  state.pages ||= {};
  // Other services can have more cards or FAQs than the preview page.
  const previous = state.pages[key] || {};
  const retained = bulk ? previous : Object.fromEntries(Object.entries(previous).filter(([field]) => !defaults.has(field)));
  const edits = { ...retained, ...fields };
  if (Object.keys(edits).length) state.pages[key] = edits;
  else delete state.pages[key];
}

cms.get("/page", async (req,res) => {
  const {content, draft, revision} = await restore();
  const state = draft || content;
  const path = req.query.path;
  const sections = typeof path === "string" && template(state,path);
  if (!sections) return res.status(404).json({error:"Page not found."});
  const scope = req.query.scope || "page";
  const context = pageContext(state,path,scope);
  if (!context) return res.status(400).json({error:"Invalid template scope."});
  const {key, keys, variables} = context;
  const lower = {}, higher = {};
  let past = false;
  for (const level of Object.values(keys)) {
    if (level === key) past = true;
    else (past ? higher : lower)[level] = state.pages?.[level];
  }
  const pick = record => Object.fromEntries(sections.flatMap(s => s.fields)
    .filter(f => record?.[f.key] !== undefined).map(f => [f.key,record[f.key]]));
  res.json({ revision, sections, key, variables,
    published:pick(content.pages?.[key]), edits:pick(state.pages?.[key]),
    current:resolveCopy(content.pages,path,variables),
    inherited:resolveCopy(lower,path,variables),
    overrides:resolveCopy(higher,path,variables),
  });
});

cms.get("/changes", listHistory);

cms.get("/history", async (req, res) => {
  const path = req.query.path;
  const {content} = await restore();
  if (typeof path !== "string" || !/^\/(services(?:\/|$)|industry\/)/.test(path)) return res.sendStatus(400);
  const versions = await history().find({ group:"pages", fields:{$exists:true}, path, version: { $lt: content.revision } })
    .sort({version:-1}).limit(7).toArray();
  res.json(versions);
});

let confirmation;
let saving = false;
cms.get("/", async (req, res) => res.json(workspace(await restore())));
cms.post(["/", "/confirm", "/publish", "/discard", "/schedule", "/restore"], async (req, res) => {
  const conflict = () => res.status(409).json({ error: "Settings changed. Reload before continuing." });
  if (saving) return conflict();
  saving = true;
  try {
    const current = await restore();
    if (req.body?.revision !== current.revision) return conflict();
    const { content, draft } = current;
    const revision = current.revision + 1;
    const next = { revision, content };
    if (req.path === "/restore") {
      const id = req.body.id;
      if (typeof id !== "string") return res.sendStatus(400);
      const record = await history().findOne({_id:id,group:{$exists:true},fields:{$exists:true},version:{$lt:content.revision}});
      if (!record) return res.status(410).json({error:"This version is no longer available."});
      const state = structuredClone(draft || content);
      const error = restoreEntry(state,record);
      if (error) return res.status(400).json({error});
      if (differences(content,state).length) next.draft = state;
      next.pendingHistory = entries(draft || content,state,revision,"Restored " + record.label);
    } else if (req.path === "/") {
      const result = schema.safeParse(req.body);
      if (!result.success || (result.data.type === "location" && !result.data.market && !result.data.country))
        return res.status(400).json({ error: "Check the fields, URL format and city names." });
      const state = structuredClone(draft || content);
      const error = result.data.type === "bulk" ? validateBulk(state,result.data)
        : result.data.type === "page" ? validatePage(state,result.data) : validate(state, result.data);
      if (error) return res.status(400).json({ error });
      if (result.data.type === "seo") {
        const {key,location,fields} = result.data;
        const issue = validateSeo(state,location ? location+key.slice("/services".length) : key,fields);
        if (issue) return res.status(400).json({error:issue});
      }
      next.pendingHistory = entries(draft || content,state,revision,result.data.type === "bulk" ? "Bulk draft" : "Draft saved");
      if (differences(content, state).length) next.draft = state;
    } else {
      if (!draft) return conflict();
      if (req.path === "/confirm") {
        confirmation = { token: randomUUID(), revision: current.revision, start: Date.now() };
        return res.json({ token: confirmation.token });
      }
      if (req.path === "/schedule") {
        const at = Date.parse(req.body.at);
        if (!Number.isFinite(at) || at <= Date.now())
          return res.status(400).json({ error: "Choose a future date and time." });
        const job = {
          id: randomUUID(), at, status: "Scheduled", changes: differences(content, draft),
          edits: scheduledEdits(content, draft),
        };
        next.jobs = [...(current.jobs || []), job];
      }
      if (req.path === "/publish") {
        if (!confirmation || confirmation.revision !== current.revision ||
            confirmation.token !== req.body.token || Date.now() - confirmation.start < 6000 ||
            Date.now() - confirmation.start > 60000)
          return res.status(409).json({ error: "Confirmation expired or incomplete. Please confirm again." });
        next.pendingHistory = entries(content,draft,revision,"Published",true);
        next.content = { ...draft, revision };
      }
    }
    if (req.path === "/schedule") next.pendingHistory = entries(content,draft,revision,"Scheduled");
    if (req.path === "/discard") next.pendingHistory = entries(draft,content,revision,"Discarded");
    const update = next.draft ? { $set: next } : { $set: next, $unset: { draft: "" } };
    const result = await collection().updateOne(
      { _id: "cms", revision: current.revision }, update, { upsert: !current._id }
    );
    if (!result.matchedCount && !result.upsertedCount) return conflict();
    confirmation = undefined;
    await flushHistory(next);
    if (req.path === "/publish") await publish(next.content);
    res.json(workspace({ jobs: current.jobs, ...next }));
  } finally {
    saving = false;
  }
});

export function scheduledEdits(content, draft) {
  const edits = [];
  for (const group of ["pages", "seo"]) {
    const before = content[group] || {};
    const after = draft[group] || {};
    for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
      if (!isDeepStrictEqual(before[key], after[key]))
        edits.push({ group, key, before: before[key] ?? null, after: after[key] ?? null });
    }
  }
  // URLs and markets share a namespace and must stay consistent.
  const routing = ["routes", "markets", "redirects"];
  if (routing.some(g => !isDeepStrictEqual(content[g], draft[g]))) {
    for (const group of routing)
      edits.push({ group, before: content[group] || {}, after: draft[group] || {} });
  }
  return edits;
}

export function applyScheduled(state, edits) {
  const result = structuredClone(state);
  for (const { group, key, before, after } of edits) {
    const value = key ? state[group]?.[key] ?? null : state[group] || {};
    if (!isDeepStrictEqual(value, before)) return null;
    if (!key) result[group] = after;
    else {
      result[group] ||= {};
      if (after === null) delete result[group][key];
      else result[group][key] = after;
    }
  }
  return edits.some(e=>!e.key) && checkRoutes(result) ? null : result;
}

export async function runDue() {
  if (saving) return;
  saving = true;
  try {
    const current = await collection().findOne({
      _id: "cms", jobs: { $elemMatch: { status: "Scheduled", at: { $lte: Date.now() } } },
    });
    if (!current) return;
    await flushHistory(current);
    const { jobs, content, draft, revision } = current;
    const job = jobs.filter(j => j.status === "Scheduled").sort((a,b) => a.at - b.at)[0];
    const updated = applyScheduled(content, job.edits);
    const merged = draft && applyScheduled(draft, job.edits);
    const next = { revision: revision + 1, jobs };
    if (updated && (!draft || merged)) {
      next.pendingHistory = entries(content,updated,next.revision,"Scheduled publish",true);
      next.content = { ...updated, revision: next.revision };
      if (merged) next.draft = { ...merged, revision: next.revision };
      job.status = "Published";
      delete job.edits;
    } else {
      job.status = "Conflict";
    }
    job.finished = Date.now();
    const result = await collection().updateOne({ _id: "cms", revision }, { $set: next });
    if (result.matchedCount && next.content) {
      await flushHistory(next);
      await publish(next.content);
    }
  } finally {
    saving = false;
  }
}

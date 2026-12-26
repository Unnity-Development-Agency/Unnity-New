import mongoose from "mongoose";
import { isDeepStrictEqual } from "node:util";
import { catalog, validate, checkRoutes } from "./catalog.js";

export const history = () => mongoose.connection.db.collection("page_versions");
const settings = () => mongoose.connection.db.collection("site_settings");
const limit = 7;

// Count archived versions of this specific item, including expired ones.
// Internal revisions still guard writes and are independent of display labels.
async function versionLabel({group,path,version}) {
  const index = await history().countDocuments({group,path,version:{$lt:version}});
  return "v" + (1 + Math.floor(index / 10)) + "." + (index % 10);
}

// This pointer contains no backup payload. It moves only after a publish.
async function markLive(record) {
  const {group,path,archived,changed,version,revision} = record;
  const [major,minor] = record.label.slice(1).split(".").map(Number);
  const label = "v"+(major+(minor===9?1:0))+"."+((minor+1)%10);
  const id = "live:"+group+":"+path;
  const live = {group,path,archived,live:true,label,action:"Published",sourceVersion:version,
    scheduled:record.action==="Scheduled publish",changed:changed||[],revision:revision??null};
  await history().updateOne({_id:id},{$setOnInsert:live},{upsert:true});
  await history().updateOne({_id:id,sourceVersion:{$lt:version}},{$set:live});
}

// The revision update and its pending archive are one MongoDB write.
// Retrying after a restart cannot recreate expired fields.
export function entries(before, after, revision, action, published = false) {
  const archived = new Date();
  const records = [];
  for (const group of ["pages","seo","routes","markets","redirects"]) {
    const from = before[group] || {};
    const to = after[group] || {};
    for (const path of new Set([...Object.keys(from), ...Object.keys(to)])) {
      const old = from[path] || {};
      const value = to[path] || {};
      if (isDeepStrictEqual(old,value)) continue;
      const changed = [...new Set([...Object.keys(old), ...Object.keys(value)])]
        .filter(key => !isDeepStrictEqual(old[key],value[key]));
      records.push({
        _id: [revision,group,path].join(":"), group,path,action,archived,changed,revision,
        ...(published ? { version:before.revision, fields:old, fieldCount:Object.keys(old).length } : {}),
      });
    }
  }
  return records;
}

async function expire(group,path) {
  const query = { group,path,fields:{$exists:true} };
  const [cutoff] = await history().find(query,{projection:{version:1}})
    .sort({version:-1}).skip(limit).limit(1).toArray();
  if (cutoff) await history().updateMany({...query,version:{$lte:cutoff.version}},
    { $unset:{fields:""}, $set:{expired:true} });
}

export async function flushHistory(state) {
  if (!state?.pendingHistory) return;
  const records = state.pendingHistory;
  if (records.length) {
    await Promise.all(records.filter(r=>r.fields).map(async record=>{
      record.label = await versionLabel(record);
    }));
    await history().bulkWrite(records.map(record=>({updateOne:{
      filter:{_id:record._id},update:{$setOnInsert:record},upsert:true,
    }})));
    for (const record of records) if (record.fields) {
      await markLive(record);
      await expire(record.group,record.path);
    }
  }
  await settings().updateOne({_id:"cms",revision:state.revision},{$unset:{pendingHistory:""}});
}

export async function prepareHistory() {
  const db = history();
  await db.createIndex({group:1,path:1,version:-1});
  await db.createIndex({archived:-1,_id:-1});
  const current = await settings().findOne({_id:"cms"});
  if (!current) return;
  await db.updateMany({group:{$exists:false},version:{$lt:current.content.revision}},
    {$set:{group:"pages",action:"Published"}});
  const unnumbered = db.find({group:{$exists:true},version:{$exists:true},label:{$exists:false}});
  for await (const record of unnumbered) {
    const metadata = {label:await versionLabel(record)};
    if (record.fields) metadata.fieldCount = Object.keys(record.fields).length;
    await db.updateOne({_id:record._id},{$set:metadata});
  }
  await flushHistory(current);
  const latest = db.aggregate([
    {$match:{group:{$exists:true},version:{$exists:true}}},
    {$sort:{group:1,path:1,version:-1}},
    {$group:{_id:{group:"$group",path:"$path"},record:{$first:"$$ROOT"}}},
  ]);
  for await (const {record} of latest) await markLive(record);
  const oversized = await db.aggregate([
    {$match:{fields:{$exists:true},group:{$exists:true}}},
    {$group:{_id:{group:"$group",path:"$path"},count:{$sum:1}}},
    {$match:{count:{$gt:limit}}},
  ]).toArray();
  for (const {_id} of oversized) await expire(_id.group,_id.path);
}

export function restoreEntry(state, record) {
  const {group,path,fields} = record;
  if (group === "routes")
    return validate(state,{type:"rename",key:path,slug:fields.slug || path.split("/").pop()});
  const prior = group === "markets" && catalog(state);
  state[group] ||= {};
  if (Object.keys(fields).length) state[group][path] = fields;
  else delete state[group][path];
  if (prior) {
    const next = catalog(state);
    const keep = new Set([...next.rows.map(r=>r.key),...next.locations.map(l=>l.prefix)]);
    const removed = [...prior.rows.map(r=>r.key),...prior.locations.map(l=>l.prefix)].filter(k=>!keep.has(k));
    const keys = [state.pages,state.seo,state.routes].flatMap(g=>Object.keys(g||{}));
    if (removed.some(k=>keys.some(key=>key===k || key.startsWith(k+"/"))))
      return "This location still has custom pages, SEO or redirects. Review those changes first.";
  }
  if (group==="markets" || group==="redirects") return checkRoutes(state);
}

export async function listHistory(req,res) {
  const {group,status,search,from,to} = req.query;
  const query = {group:{$exists:true}};
  if (["pages","seo","routes","markets","redirects"].includes(group)) query.group = group;
  if (status === "available") query.fields = {$exists:true};
  if (status === "expired") query.expired = true;
  if (status === "activity") { query.version = {$exists:false}; query.live = {$ne:true}; }
  if (status === "live") query.live = true;
  if (status === "published") query.action = {$in:["Published","Scheduled publish"]};
  if (typeof search === "string" && search.trim()) {
    const pattern = search.trim().slice(0,120).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    query.$or = ["path","action","changed","label"].map(key=>({[key]:{$regex:pattern,$options:"i"}}));
  }
  if (from || to) {
    query.archived = {};
    if (from && Number.isFinite(Date.parse(from))) query.archived.$gte = new Date(from);
    if (to && Number.isFinite(Date.parse(to))) query.archived.$lt = new Date(to);
  }
  const page = Math.max(0,Math.min(100000,parseInt(req.query.page,10)||0));
  const rows = await history().find(query,{projection:{fields:0}}).sort({archived:-1,_id:-1})
    .skip(page*30).limit(31).toArray();
  res.json({rows:rows.slice(0,30),more:rows.length>30});
}

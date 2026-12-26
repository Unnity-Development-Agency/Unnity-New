export const normalize = text => text.trim().toLowerCase().replace(/\s+/g," ").replace(/[?.!]+$/,"");
export function questions(source, edit) {
  const seen = new Set();
  return [...source.faqs,...(edit.questions||[])].filter(([q,a])=>{
    const key = normalize(q);
    if (!key || !a.trim() || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function buildSchema(source, edit = {}) {
  const {kind,url,home,brand,contact} = source;
  if (edit.schemaMode === "disabled") return null;
  const options = edit.schemaMode === "custom" || (!edit.schemaMode && edit.schemaName) ? edit : {};
  const graph = [];
  const ref = id => ({"@id":id});
  const add = (type,key,fields,base=url) => {
    const id = base+"#"+key;
    graph.push({"@type":type,"@id":id,...fields});
    return ref(id);
  };
  const org = add(contact ? "LocalBusiness" : "Organization","organization",{
    name:options.schemaProvider||brand,url:home,
    ...(contact ? {address:contact.address,telephone:contact.phone,email:contact.email} : {})
  },home);
  const website = add("WebSite","website",{name:brand,url:home,publisher:org},home);
  const name = options.schemaName || (["service","film"].includes(kind) ? source.name : edit.title || source.name);
  const description = options.schemaDescription || edit.description || source.description;
  const page = {url,name,description,isPartOf:website,publisher:org};
  if (edit.image) page.image = edit.image;
  if (kind === "contact") page.mainEntity = org;
  if (["service","industry","film"].includes(kind)) {
    const areas = options.schemaArea ? options.schemaArea.split(",").map(v=>v.trim()).filter(Boolean) : source.areas;
    const service = {name,url,description,provider:org,
      serviceType:options.schemaCategory || (kind==="film" ? ["AI ad films","AI product videos","Multilingual AI video production"] : name)};
    if (areas?.length) service.areaServed = [...new Set(areas)].map(area=>({
      "@type":options.schemaArea ? "Place" : source.country ? "AdministrativeArea" : "City",name:area,
      ...(source.country && !options.schemaArea ? {containedInPlace:{"@type":"Country",name:source.country}} : {})
    }));
    if (source.offers && options.schemaOffers !== false) service.hasOfferCatalog = {
      "@type":"OfferCatalog",name,itemListElement:source.offers.map(([name,description])=>({
        "@type":"Offer",itemOffered:{"@type":"Service",name,description}
      }))};
    page.mainEntity = add("Service","service",service);
  }
  if (source.items && options.schemaList !== false) {
    const list = add("ItemList","list",{name:source.listName,numberOfItems:source.items.length,
      itemListElement:source.items.map((item,i)=>({"@type":"ListItem",position:i+1,...item}))});
    page[page.mainEntity ? "about":"mainEntity"] = list;
  }
  if (source.crumbs && options.schemaBreadcrumb !== false) page.breadcrumb = add("BreadcrumbList","breadcrumbs",{
    itemListElement:source.crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,name:c.name,item:c.url}))
  });
  if (source.videos && options.schemaVideos !== false) page.video = source.videos.map(({id,...video})=>
    add("VideoObject","video-"+id,{...video,uploadDate:options.videoDates?.[id]}));
  const faq = questions(source,edit);
  if (faq.length && options.schemaFaq !== false) page.hasPart = add("FAQPage","faq",{
    mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))
  });
  if (edit.sourceUrl) page.citation = edit.sourceUrl;
  const type = {directory:"CollectionPage",contact:"ContactPage",blog:["CollectionPage","Blog"]}[kind] || "WebPage";
  add(type,"page",page);
  return {"@context":"https://schema.org","@graph":graph};
}

export function checkSchema(graph) {
  const issues = [];
  const ids = new Set();
  if (!graph) return issues;
  for (const node of graph["@graph"]) {
    const id = node["@id"];
    if (!id || ids.has(id)) issues.push("Missing or duplicate identifier for "+node["@type"]);
    ids.add(id);
    if (!node.name && !["FAQPage","BreadcrumbList"].includes(node["@type"])) issues.push("Missing name for "+node["@type"]);
    if (node["@type"]==="VideoObject" && !node.uploadDate) issues.push("Add the verified upload date for "+node.name);
  }
  function visit(value) {
    if (!value || typeof value!=="object") return;
    if (value["@id"] && !ids.has(value["@id"])) issues.push("Unresolved reference "+value["@id"]);
    for (const [key,item] of Object.entries(value)) {
      if (["url","contentUrl","thumbnailUrl","citation","image"].includes(key) && item && !/^https?:\/\//.test(item)) issues.push("Invalid "+key);
      visit(item);
    }
  }
  visit(graph);
  return [...new Set(issues)];
}

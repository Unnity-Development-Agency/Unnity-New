import { searchMetadata } from "../app/components/services/search-copy.mjs";
import { FAQ_DATA } from "../app/components/home-faq.mjs";
import { CONTACT } from "../app/components/contact.mjs";
import { FILMS } from "../app/components/AigeneratedVideoparts/films.js";
import { marketContent, localFilm } from "../app/components/services/market-content.mjs";
import { serviceAreas } from "../app/components/services/areas.mjs";
import { directoryGroups } from "../app/components/services/directory-groups.js";
import catalogue from "../app/components/services/service-catalogue.json" with {type:"json"};
import { industryContent } from "../app/industry/[slug]/content.mjs";
import { industryFaqs } from "../app/industry/[slug]/faqs.mjs";
import { resolveCopy, variablesFor } from "./service-template.mjs";

const names = {"/contact":"Contact us","/blog":"Blog","/brands":"Brands","/work/creative":"Content & creative","/work/paid-media":"Paid media","/work/brand-strategy":"Brand strategy"};

// Both the CMS draft and the public renderer use the same source fields and route mapper.
export function schemaSource({path, pages, publicPath, site, service, city, country, prefix}) {
  const link = key => site.url + publicPath(key);
  const base = {url:link(path),home:link("/"),brand:site.name,faqs:[]};
  if (path === "/") return {...base,kind:"home",name:site.title,description:site.description,
    faqs:FAQ_DATA.flatMap(g=>g.items.map(item=>[item.q,item.a]))};
  if (names[path]) return {...base,kind:path.slice(1),name:names[path],placeholder:true,
    contact:path === "/contact" ? CONTACT : undefined};
  if (path.startsWith("/industry/")) {
    const slug = path.slice(10);
    const original = industryContent(slug);
    if (!original) return;
    const copy = resolveCopy(pages,path,{industry:original.values.accent,slug:publicPath(path).split("/").pop()});
    const {values,cards,story} = industryContent(slug,copy);
    return {...base,kind:"industry",name:values.title+" "+values.accent,description:values.intro,
      faqs:[[story.question,story.answer], ...industryFaqs[slug].items.map(({q,a}) => [q,a])],listName:values.servicesHeading,
      items:cards.map(card=>({name:card.name,url:link("/services/"+card.slug)}))};
  }
  if (!prefix) return;
  const slug = path.slice(prefix.length+1);
  const film = slug === "ai-generated-videos";
  const name = film ? "AI Video Production" : service?.name;
  const copy = resolveCopy(pages,path,variablesFor(slug,name,prefix==="/services"?undefined:city,country||"India",publicPath(path)));
  const location = city + (country ? ", "+country : "");
  const areas = prefix === "/services" ? serviceAreas : [city];
  if (!slug) {
    const listName = site.name+" services in "+location;
    return {...base,kind:"directory",name:copy.title ? copy.title+" "+(copy.accent||"in "+city) : listName,
      description:copy.intro,listName,items:directoryGroups.flatMap(g=>catalogue.filter(item=>item.category===g.title))
        .map(item=>({name:(copy[item.slug+"Name"]||item.name)+" in "+location,url:link(prefix+"/"+item.slug)}))};
  }
  if (!service && !film) return;
  const pairs = (rows,key) => rows.map(([title,text],i)=>[copy[key+i+"Title"]||title,copy[key+i+"Text"]||text]);
  const market = marketContent(slug, city, country);
  const crumbs = [{name:"Home",url:base.home},{name:copy.breadcrumb||"Services in "+city,url:link(prefix)}];
  if (service?.parent && !film) crumbs.push({name:service.parent,url:link(prefix+"/"+service.parent.toLowerCase().replace(/[^a-z0-9]+/g,"-"))});
  crumbs.push({name:copy.breadcrumbName||copy.title||name,url:base.url});
  return {...base,kind:film?"film":"service",name:copy.title||searchMetadata({slug, country})?.heading||name,areas,country,crumbs,
    description:copy.intro || market?.intro || (film ? "AI ad films, product videos and brand stories, written and directed by Unnity." : service.description || service.intro),
    offers:film ? undefined : pairs(service.capabilities,"scope"),
    faqs:pairs(film ? localFilm(city, country).faqs : [...service.faqs, ...(market?.faqs || [])],"faq"),
    videos:film ? FILMS.map((f,i)=>({id:f.id,name:copy["film"+i+"Title"]||f.title,
      description:copy["film"+i+"Text"]||f.description,thumbnailUrl:site.url+f.poster,
      contentUrl:site.url+(Array.isArray(f.src)?f.src[0]:f.src)})) : undefined};
}

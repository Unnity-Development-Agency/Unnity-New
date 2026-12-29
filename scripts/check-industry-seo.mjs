import assert from 'node:assert/strict';
import {industries} from '../src/app/industry/industries.js';
import {topics} from '../src/app/industry/[slug]/topics.mjs';
import {industryContent} from '../src/app/industry/[slug]/content.mjs';
import {industryFaqs} from '../src/app/industry/[slug]/faqs.mjs';
import {schemaSource} from '../src/lib/schema-source.mjs';
import data from '../src/lib/published.json' with {type:'json'};
import {routeMap} from '../src/lib/paths.mjs';
import countries from '../src/app/components/services/countries.json' with {type:'json'};
import fs from 'node:fs';
import {checkSchema} from '../src/lib/schema.mjs';
const report=[];
const destinations=new Set();
const {publicPath}=routeMap(data.routes,[...countries.map(m=>m.slug),...Object.keys(data.markets)]);
const seen=new Set();
let count=0;
for(const {slug} of industries){
 const path='/industry/'+slug;
 const {values:v,story,cards}=industryContent(slug);
 const [,desc,title]=topics[slug];
 const faq=industryFaqs[slug].items;
 const schema=schemaSource({path,pages:data.pages,publicPath,site:{name:'Unnity',url:'https://www.unnity.in'}});
 assert.equal(schema.name,v.title+' '+v.accent);
 assert.equal(schema.description,v.intro);
 assert.deepEqual(schema.faqs,[[story.question,story.answer],...faq.map(({q,a})=>[q,a])]);
 assert.equal(cards.length,6);
 assert(faq.length>=8);
 for (const x of [v.intro,title,desc,v.accent,...cards.map(c=>c.summary),faq[1].q]) {
 assert(x && !/undefined|\{\w+\}/.test(x) && !seen.has(x),slug+' '+x);
 seen.add(x);
 }
 const res=await fetch('http://localhost:3000'+publicPath(path),{headers:{'user-agent':'Googlebot'},signal:AbortSignal.timeout(65000)});
 const raw=await res.text();
 const html=raw.replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('<!-- -->','');
 assert.equal(res.status,200);
 for(const x of ['<title>'+title+' | Unnity</title>','name="description" content="'+desc+'"','<h1>'+v.title+' <span>'+v.accent+'</span></h1>',v.intro,faq[1].q,'name="robots" content="index, follow"','rel="canonical" href="'+schema.url+'"',...cards.map(c=>c.summary)]) assert(html.includes(x),slug+' missing '+x);
 const h1s=(html.match(/<h1[ >]/g)||[]).length;
 assert.equal(h1s,1);
 const graph=[...raw.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(g=>g['@graph']?.some(x=>x['@type']==='FAQPage'));
 assert(graph,slug);
 assert.deepEqual(checkSchema(graph),[]);
 const entity=type=>graph['@graph'].find(x=>x['@type']===type);
 assert.equal(entity('Service').name,schema.name);
 assert.deepEqual(entity('FAQPage').mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),schema.faqs);
 assert.equal(entity('ItemList').numberOfItems,6);
 const text=html.split('<main id="main-content">').pop().split('</main>')[0].replace(/<script[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ');
 for(const item of faq)assert(text.includes(item.q),item.q);
 assert(text.includes(v.primary)&&text.includes(v.secondary)&&text.includes('Talk to our team'),slug+' contact');
 for(const card of cards){
   const href=publicPath('/services/'+card.slug);
   assert(html.includes('href="'+href+'"'),href);
   assert(fs.existsSync('src/app/Services/'+card.slug+'/page.js'),href);
   destinations.add(href);
 }
 report.push({slug,status:res.status,h1s,titleLength:(title+' | Unnity').length,descriptionLength:desc.length,heroWords:v.intro.split(' ').length,faqs:faq.length,services:cards.length,schemaIssues:checkSchema(graph).length,campaign:cards[0].slug,sampleReviews:text.includes('fictional examples')});
 console.log(++count,slug);
}
console.log('Service routes',destinations.size);
if(process.argv.includes('--report')) fs.writeFileSync('node_modules/.cache/industry-audit.json',JSON.stringify(report,null,2));

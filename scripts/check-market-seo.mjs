import assert from "node:assert/strict";
import { buildMarkets, slugify } from "../src/lib/paths.mjs";
import data from "../src/lib/published.json" with { type: "json" };
import countries from "../src/app/components/services/countries.json" with { type: "json" };
import catalogue from "../src/app/components/services/service-catalogue.json" with { type: "json" };
import { marketReady, marketService, targetsIndia } from "../src/app/components/services/market-plan.mjs";
import { localIntro } from "../src/app/components/services/briefs.mjs";
import { localize, localFaqs } from "../src/app/components/services/localize.mjs";

import { localService, localFilm, marketContent } from "../src/app/components/services/market-content.mjs";
import { marketLinks } from "../src/app/components/services/market-links.mjs";
import { schemaSource } from "../src/lib/schema-source.mjs";

const markets = buildMarkets(countries, data.markets);
const services = await Promise.all(catalogue.map(async item =>
  item.slug === "ai-generated-videos" ? item : (await import("../src/app/Services/" + item.slug + "/service.js")).service
));
const titles = new Set(), descriptions = new Set(), heroes = new Set(), solutions = new Set(), directories = new Set();
let count = 0, held = 0;
function unique(set, value, context) {
  assert(value && !/undefined|\[object Object\]|\bnull\b/.test(value), context);
  assert(!set.has(value), "Repeated content: " + context + " " + value.slice(0,90));
  set.add(value);
}
for (const market of markets) {
  const country = market.slug === "india" ? undefined : market.slug;
  for (const city of market.cities) {
    assert(!/^raj(a)?sthan$/i.test(city), "Retired test market in snapshot");
    const context = market.slug + "/" + slugify(city);
    assert(marketReady(city, "", country), context);
    unique(directories, localIntro(city, country), context);

    for (const source of services) {
      const key = context + "/" + source.slug;
      const local = city === "Delhi" ? source : marketService(localize(source, city), city, country, country === "united-arab-emirates" ? "UAE" : country && market.name);
      if (local.faqs && city !== "Delhi") {
        localFaqs(local, city, local.countryName);
        assert(local.faqs.every(([q,a]) => q && a && !a.includes("undefined")), key);
        assert(!JSON.stringify(local.faqs).includes("Greater Noida"), key);
      }
      const content = marketContent(source.slug, city, country);
      count++;
      if (!marketReady(city, source.slug, country)) {
        assert(targetsIndia(source.slug, country), key);
        assert.equal(content, null, key);
        held++;
        continue;
      }
      if (city !== "Delhi") {
        unique(titles,local.seoTitle,key);
        unique(descriptions,local.description,key);
      }
      assert(content, key);
      const film = source.slug === "ai-generated-videos";
      const visible = film ? localFilm(city, country) : localService(local);
      unique(heroes, film ? visible.defaults.intro : visible.intro, key);
      unique(solutions, film ? visible.defaults.uses1Text : visible.solutionsIntro, key);
      assert(content.intro.length >= 150 && content.solutions.length >= 135, key);
      assert((film ? visible.defaults.approach1Text : visible.process[1][1]).includes(content.strategy), key);
      const prefix = city === "Delhi" ? "/services" : "/services/" + (country ? country + "/" : "") + slugify(city);
      const schema = schemaSource({path:prefix + "/" + source.slug, pages:{}, publicPath:x=>x,
        site:{name:"Unnity Media",url:"https://example.org"}, service:local, city,country:local.countryName,prefix});
      assert.deepEqual(schema.faqs, visible.faqs.map(([q,a])=>[q,a]), key);
      assert.equal(schema.description, content.intro, key);
      const {related,places,destinations} = marketLinks(source.slug, city, content);
      assert(related.length >= 2 && places.length && (destinations.length || targetsIndia(source.slug,"australia")), key);
      for(const item of related) assert(item.slug !== source.slug && marketReady(city,item.slug,country),key);
      for(const target of [...places,...destinations.flatMap(m=>m.cities.map(city=>({city,country:m.country})))]) {
        assert(markets.some(m=>m.slug===(target.country||"india") && m.cities.includes(target.city)),key);
        assert(marketReady(target.city,source.slug,target.country),key);
      }
    }
  }
}
assert.equal(marketReady("Unreviewed", "google-ads", "united-states"), false);
assert.equal(marketReady("Austin", "unreviewed", "united-states"), false);
console.log({ services:services.length, markets:directories.size, checked:count, held, distinctHeroes:heroes.size, distinctSolutions:solutions.size });

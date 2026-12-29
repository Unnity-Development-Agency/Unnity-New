import { serviceMentions } from "../src/app/components/services/service-mentions.mjs";
import { searchMetadata } from "../src/app/components/services/search-copy.mjs";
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
const strippedHeroes = new Set(), strippedSolutions = new Set();
const pagesByMarket = {};
const requiredTerms = {
  "google-ads": ["PPC advertising agency", "Google Ads management services"],
  "meta-ads": ["Meta Ads agency", "Facebook Ads agency"],
  "social-performance-combo": ["lead generation agency", "performance marketing services"],
  "website-development": ["web design agency"],
  "social-media-marketing": ["social media marketing agency"],
  "local-seo-location-pages-audit": ["local SEO services"],
  "shopify-development": ["Shopify developer"],
  "app-development": ["app development company"],
  "amazon-ads": ["Amazon PPC agency"],
};
const placeNames = markets.flatMap(m => m.cities).concat("Delhi NCR", "Newcastle upon Tyne", "Newcastle, NSW");
const cityPattern = new RegExp("\\b(?:" + placeNames.sort((a,b) => b.length - a.length)
  .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\b", "gi");
const stripPlaces = value => value.replace(cityPattern, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const services = await Promise.all(catalogue.map(async item =>
  item.slug === "ai-generated-videos" ? item : (await import("../src/app/Services/" + item.slug + "/service.js")).service
));
const titles = new Set(), descriptions = new Set(), heroes = new Set(), solutions = new Set(), directories = new Set();
let count = 0, held = 0, linked = 0;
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
      const local = city === "Delhi" ? { ...source, ...searchMetadata(source) } : marketService(localize(source, city), city, country, country === "united-arab-emirates" ? "UAE" : country && market.name);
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
      const search = searchMetadata(local);
      assert(search && local.seoTitle.startsWith(search.heading), key);
      assert(local.description.includes(city) && !local.description.includes("{place}"), key);
      assert(!/[{}<>]|Unnity Media/i.test(local.description), key);
      if (country) {
        const domestic = searchMetadata({slug:source.slug, city});
        assert.notEqual(search.description, domestic.description, key + " needs market-specific copy");
      }
      const mentions = serviceMentions(search.faqIntro, local);
      assert(mentions.length, key + " needs a relevant next step");
      for (const mention of mentions) {
        assert(mention.slug !== source.slug && marketReady(city, mention.slug, country), key);
        assert.equal(search.faqIntro.slice(mention.index, mention.index + mention.label.length), mention.label);
      }
      linked++;
      unique(titles, local.seoTitle, key);
      unique(descriptions, local.description, key);
      assert(content, key);
      const film = source.slug === "ai-generated-videos";
      const visible = film ? localFilm(city, country) : localService(local);
      pagesByMarket[market.slug] = (pagesByMarket[market.slug] || 0) + 1;
      const faqText = visible.faqs.flat().join(" ").toLowerCase();
      for (const term of requiredTerms[source.slug] || []) {
        assert(faqText.includes(term.toLowerCase()), key + " missing " + term);
      }
      if (film) assert(faqText.includes(search.heading.toLowerCase()), key);
      unique(heroes, film ? visible.defaults.intro : visible.intro, key);
      unique(solutions, film ? visible.defaults.uses1Text : visible.solutionsIntro, key);
      unique(strippedHeroes, stripPlaces(content.intro), key);
      unique(strippedSolutions, stripPlaces(content.solutions), key);
      assert(content.intro.includes(city) && local.seoTitle.includes(city), key);
      if (/^(gmb-|google-my-business|duplicate-listing)/.test(source.slug)) {
        assert.doesNotMatch(JSON.stringify(content), /reservation|purchase|ad spend|checkout/i, key);
      }
      if (source.slug === "gmb-suspension-recovery") {
        const copy = JSON.stringify([visible.intro, visible.solutionsIntro, visible.process, visible.faqs, visible.reasons, visible.solutions]);
        assert.doesNotMatch(copy, /reservation|purchase|ad spend|checkout/i, key);
        for (const term of ["suspended", "documents", "rejected", "verification", "five business days"]) {
          assert(copy.toLowerCase().includes(term), key + " missing " + term);
        }
      }
      assert(content.intro.length >= 150 && content.solutions.length >= 135, key);
      assert((film ? visible.defaults.approach1Text : visible.process[1][1]).includes(content.strategy), key);
      const prefix = city === "Delhi" ? "/services" : "/services/" + (country ? country + "/" : "") + slugify(city);
      const schema = schemaSource({path:prefix + "/" + source.slug, pages:{}, publicPath:x=>x,
        site:{name:"Unnity",url:"https://example.org"}, service:local, city,country:local.countryName,prefix});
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
console.log({ pagesByMarket, heroesWithoutCities:strippedHeroes.size, solutionsWithoutCities:strippedSolutions.size });
assert.equal(marketReady("Austin", "unreviewed", "united-states"), false);
assert.deepEqual(serviceMentions("Technical SEO audit, SEO, Google Ads and Google Ads", {slug:"seo-optimization"}).map(m=>m.slug), ["technical-seo-indexing-audit", "google-ads"]);
assert.deepEqual(serviceMentions("Meesho Ads and Flipkart Ads", {country:"australia"}), []);
console.log({ services:services.length, linked, markets:directories.size, checked:count, held, distinctTitles:titles.size, distinctDescriptions:descriptions.size, distinctHeroes:heroes.size, distinctSolutions:solutions.size });

import assert from "node:assert/strict";
import { buildMarkets, slugify } from "../src/lib/paths.mjs";
import data from "../src/lib/published.json" with { type: "json" };
import countries from "../src/app/components/services/countries.json" with { type: "json" };
import catalogue from "../src/app/components/services/service-catalogue.json" with { type: "json" };
import { marketReady, marketService, targetsIndia } from "../src/app/components/services/market-plan.mjs";
import { localIntro, briefText } from "../src/app/components/services/briefs.mjs";
import { localize, localFaqs } from "../src/app/components/services/localize.mjs";

const markets = buildMarkets(countries, data.markets);
const services = await Promise.all(catalogue.map(async item =>
  item.slug === "ai-generated-videos" ? item : (await import("../src/app/Services/" + item.slug + "/service.js")).service
));
const titles = new Set(), descriptions = new Set(), briefs = new Set(), directories = new Set();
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
      const brief = briefText(city, local);
      for (const field of ["briefTitle","focusTitle","focus","action","measure","quote"]) assert(brief[field]?.trim(), key + " missing " + field);
      count++;
      if (!marketReady(city, source.slug, country)) {
        assert(targetsIndia(source.slug, country), key);
        held++;
        continue;
      }
      if (city !== "Delhi") {
        unique(titles,local.seoTitle,key);
        unique(descriptions,local.description,key);
      }
      // Exclude the city heading and SEO metadata from this comparison.
      unique(briefs, [brief.focus, brief.action, brief.measure, brief.quote].join(" "),key);
    }
  }
}
assert.equal(marketReady("Unreviewed", "google-ads", "united-states"), false);
assert.equal(marketReady("Austin", "unreviewed", "united-states"), false);
console.log({ services:services.length, markets:directories.size, checked:count, held, distinctBriefs:briefs.size });

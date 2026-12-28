# Location SEO maintenance

Use the original market and service keys for editing. A changed public slug does not require a copy of the content. The public site uses the published settings for page overrides.

## What to edit

| Need | Source |
| --- | --- |
| International buyer example, operational constraint and business outcome | `src/app/components/services/market-examples.mjs`, grouped by country and place |
| Domestic scenarios and existing local channel guidance | `src/app/components/services/briefs.mjs` |
| Service introduction, action and measurement | `src/app/components/services/service-playbooks.mjs` |
| Scope and proposal comparison | `src/app/components/services/project-scope.js` |
| Market eligibility and page titles | `src/app/components/services/market-plan.mjs` |
| Location FAQ and regional wording | `src/app/components/services/localize.mjs` |
| A single page with approved first-party details | CMS page overrides for that location and service |

The two Newcastle records use separate country keys. Use the configured display spelling for the place. A place can be a district, town or regional service area. Do not infer that Unnity has an office in it.

## Publishing a location

1. Check demand in Search Console by landing page, country and query. Compare that with qualified requests by actual service area from sales records. Check the market and platform are supported before promising delivery.
2. Pick a specific buyer decision. Describe the constraint, how the service addresses it and what a business can measure. Treat worked examples as hypothetical. Use sourced figures with geography, date and denominator. Obtain permission before naming customers or publishing outcomes.
3. Compare the page with the closest existing alternative. If both answer the same question in the same way, consolidate the useful information on a single page or keep the new page out of search. The automated test detects exact matches only.
4. Use the CMS Indexing tab to override individual pages when justified. A page with no market brief or no complete service plan defaults to noindex. Overseas pages for Flipkart, Myntra, Meesho and Blinkit describe support for Indian sales and default to noindex. Do not block crawling of these URLs in robots.txt.
5. Run `node scripts/check-market-seo.mjs`. Verify the rendered title, H1, canonical, robots, brief, source and FAQ answers. Verify sitemap inclusion separately, including any custom canonical or exclusion. Check both city routes for places with shared names.
6. After release, record the deployment date. Review indexed URLs, selected canonical, non-brand clicks, qualified enquiries and cost per qualified enquiry where applicable. Compare equivalent periods and report cities separately. For AI discovery, save the exact query, platform, locale, date and linked source. Repeat observations and distinguish citations from mentions.

## Limits

A complete template does not establish search demand or prove originality. Existing city examples are planning illustrations. Only Austin and Dallas have city-level Census statistics in the directory. The US Census figures describe language spoken at home, not purchase intent.

The frontend excludes the retired test entry even if an older CMS snapshot returns. The source database has not been edited. Check the saved markets before the next CMS publication.

## Editorial references

- [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies) and [noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Bing on duplicate content and AI search](https://blogs.bing.com/webmaster/2025/12/Does-Duplicate-Content-Hurt-SEO-and-AI-Search-Visibility/)
- [Google Ads location settings](https://support.google.com/google-ads/answer/9376662) and [geographic reporting](https://support.google.com/google-ads/answer/2453994)
- [Austin QuickFacts](https://www.census.gov/quickfacts/fact/table/austincitytexas/NES010223) and [Dallas QuickFacts](https://www.census.gov/quickfacts/fact/table/dallascitytexas/POP815224)
- [Austin street closures](https://www.austintexas.gov/transportation-public-works/right-way-street-closures) and [Dallas airport and transit guide](https://www.visitdallas.com/plan/transportation/)

# Industry page audit

The 29 December 2026 local check covers 34 industry URLs. The mean is **7.53/10** across 340 possible points. This editorial checklist measures page readiness. It cannot predict rankings, citations, click-through rate, conversions or indexing. Temporary portfolio choices and screenshots are excluded.

| One point per page | Evidence | Points across 34 pages |
| --- | --- | ---: |
| Search snippet | Unique title and description, with the selected primary phrase in the title | 34 |
| Audience | One H1 naming the audience, with a unique introduction describing a buying decision | 34 |
| Useful service content | Six specific service descriptions per industry, all 204 distinct | 34 |
| Buyer questions | A main question with practical steps and eight FAQ answers including a new decision question | 34 |
| Next steps | Quote and service actions, contact link and six service cards. The 10 distinct service destinations responded locally | 34 |
| Crawl settings | HTTP 200, self-referencing canonical and index/follow in locally rendered HTML | 34 |
| Structured data | Service name, six-item list and FAQ answers agree with page data and pass the project graph checks | 34 |
| Pricing | Half a point for describing scope and cost drivers. No approved price ranges were supplied | 17 |
| Review evidence | The displayed reviews are illustrative. No verified customer testimonials counted | 0 |
| India demand evidence | Published India volume for the exact selected primary phrase. Only the dental page qualified | 1 |

The available score is 256/340, or 7.53/10. Individual scores are in [industry-page-audit.csv](industry-page-audit.csv). The [keyword file](../public/industry-keywords.csv) separates the supplied figures from published estimates and includes sources. Broad agency phrases do not establish demand for a longer query. US figures are labelled separately. Missing volume is an evidence gap, not a finding of zero demand.

## Recheck

With the development server running on port 3000 and the default site origin, run `node scripts/check-industry-seo.mjs --report`. This verifies page output and saves measurements to `node_modules/.cache/industry-audit.json`. The CSV files are snapshots. Review the copy, country-specific demand, pricing approvals and client evidence again before rescoring.

The audit used the [India CPC index](https://veridiancode.com/guides/india-google-ads-cpc-index) for broad queries and [Dental Master Media's India dataset](https://dentalmastermedia.com/in/) for dental queries. These are published estimates, independent of this site's traffic. Compare actual queries, impressions and clicks in Search Console after publication.

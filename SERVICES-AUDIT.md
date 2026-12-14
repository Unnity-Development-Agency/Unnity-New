# Services audit and implementation scope

## Baseline (14 December 2026)

This is the existing Unnity Media site, not a new brand build. The working tree already contained unfinished Website Development, navigation and AI film work. Preserve those changes. The supplied brief ends mid-sentence and does not include its promised Website Development breakdown; no unprovided requirements are treated as approved service offerings.

Stack: Next.js 16.4.5 App Router, React 19.3, JavaScript, Tailwind 4, scoped CSS, Lucide, GSAP and Three.js. `src/app` contains routes and components; `public` contains client imagery, film assets, logos and flags; `scripts` contains browser checks; `reference` contains design references. No application API routes or enquiry backend exist. The quote form is explicitly a preview, and Contact is a placeholder. New service enquiries should use the existing published email rather than imply a form sends messages.

Existing routes: `/`, `/Services`, `/Services/ai-generated-videos`, `/Services/website-development`, `/contact`, `/brands`, `/blog`, `/work/brand-strategy`, `/work/paid-media`, `/work/creative`, plus metadata routes (robots, sitemap, Open Graph image). Contact, Brands, Blog and the three Work pages use PlaceholderPage. The Services index says “Working”. Only AI Video and Website Development have service detail implementations.

## Complete navigation inventory

All paths below use `/Services/` followed by the slug. Existing names and destinations are retained.

| Category | Existing service | Slug | Baseline |
| --- | --- | --- | --- |
| Strategy & Brand | AI Generated Videos | ai-generated-videos | Completed reference |
| Strategy & Brand | Creative & Communication | creative-communication | Missing |
| Strategy & Brand | Content Marketing | content-marketing | Missing |
| Strategy & Brand | Reputation Management | reputation-management | Missing |
| Performance Marketing | Google Ads | google-ads | Missing |
| Performance Marketing | Meta Ads | meta-ads | Missing |
| Performance Marketing | Linkedin Ads | linkedin-ads | Missing |
| Performance Marketing | Amazon Ads | amazon-ads | Missing |
| Performance Marketing | Flipkart Ads | flipkart-ads | Missing |
| Performance Marketing | Blinkit Ads | blinkit-ads | Missing |
| Performance Marketing | ChatGPT Ads | chatgpt-ads | Missing |
| Performance Marketing | Myntra Ads | myntra-ads | Missing |
| Performance Marketing | Meesho Ads | meesho-ads | Missing |
| Performance Marketing | Snapchat Ads | snapchat-ads | Missing |
| Social | Social Media Marketing | social-media-marketing | Missing |
| Social | Influencer Marketing | influencer-marketing | Missing |
| Social | UGC Video | ugc-video | Missing |
| Social | Vox Pop Videos | vox-pop-videos | Missing |
| Social | BGC (Brand Generated Content) | brand-generated-content | Missing |
| Social | Social + Performance Combo | social-performance-combo | Missing |
| Web & Apps | Website Development | website-development | Existing full page |
| Web & Apps | Web Application Development | web-application-development | Missing |
| Web & Apps | Managed IT Services | managed-it-services | Missing |

## Services elsewhere on the website

Footer: UI/UX Design, Google Ads, Meta Ads, Website Development, SEO Optimization, Brand Consultation. Five links use lowercase `/services`, inconsistent with the actual route. Home adds App Development, Creative Design, Graphic Design, Content Creation, SEO, Brand Strategy and Video Production. The five Home service chapters are Meta Advertising, Web & App Development, Google Ads & PPC, Brand Identity & Design and LinkedIn Advertising.

Add destinations for six already advertised offerings: `ui-ux-design`, `seo-optimization`, `brand-consultation`, `app-development`, `brand-identity-design`, `video-production`. These are newly implemented pages, not invented new services. Creative Design and Graphic Design remain capabilities of Creative & Communication; Content Creation belongs to Content Marketing; Brand Strategy belongs to Brand Consultation. Existing Home labels remain intact.

Home capabilities retained in the directory/detail content: Facebook & Instagram ads, campaign strategy, audience targeting, creative campaigns, lead generation and optimization; website design/development, iOS/Android apps, ecommerce, custom web applications; Search/Display ads, keyword targeting, campaign management, conversion optimization, paid search strategy; brand strategy, logo/visual identity, creative direction, graphic design, brand communication; B2B strategy, professional targeting, lead generation and business creative.

Existing website subtypes: business/brand websites, ecommerce storefronts, web apps/customer portals, redesigns/migrations. Scope: UX/interface design, frontend, backend, CMS, APIs/business integrations, SEO/launch/maintenance. Existing FAQs also discuss WordPress, Shopify, custom builds, payments, CRM and AI chatbots. Preserve this substantive page and connect it to the complete ecosystem.

## Visual and technical findings

- Primary references inspected: `page.js`, LegacyHero, HeroVisual/coin scene, GatewayExperience, HomeMotion, home-refresh.css; AI Video route, cinematic backdrop, film cards, process, use cases and guide.
- Geist Sans/Mono; off-white #fdfcfe, plum #453057, dark brand #170c37, muted lavender #80678f. Large medium-weight headings, negative tracking, pill actions, thin borders, pastel panels and dark cinematic sections. Main content widths approximately 1180–1240px.
- Home uses Three.js coins, GSAP page turn, sticky service chapters and SVG concepts. AI Video uses a local film backdrop with dark overlay. Website uses CSS perspective scenes. Reuse lightweight CSS depth for new service visuals instead of adding WebGL contexts.
- Existing responsive thresholds vary: 650/700px content, 1000/1001px service stage, 1099/1100px header. New layouts must work at 320px and support keyboard navigation and reduced motion.
- Header mega menu already supports keyboard/focus behavior, but ServicesMenu references nonexistent group IDs/item slugs, producing duplicate heading IDs and missing React keys. Fix with stable existing titles/hrefs.
- SEO uses conditional site-origin configuration, page metadata, Service/FAQ JSON-LD, robots and sitemap. The sitemap includes only Home and the two existing detail pages. Extend it to all complete service destinations, leaving unrelated placeholder pages excluded.
- Footer contains unrelated unfinished corporate links and social `#` placeholders. These are outside this Services change; service links are repaired.

## Implementation plan

Create one service catalogue joining navigation labels with substantive service-specific descriptions, deliverables, briefing requirements and related services. Build a searchable/category-filtered index with a no-results recovery, category anchors and a connected-services section. Generate missing detail routes with breadcrumbs, tailored scope, process, FAQs, related services and working email enquiries. Keep AI Video and Home source implementations unchanged. Preserve and connect Website Development. Include static generation, canonical/social metadata, Service/Breadcrumb JSON-LD and sitemap coverage. Validate routes, unknown-slug 404s, filters, keyboard controls, mobile overflow and production build.

// One entry per stable service slug. Local examples live separately in market-examples.mjs.
export const playbooks = {
  "creative-communication": {
    intro: "Build a campaign around one customer decision, with copy, layouts and a test for whether the message is clear.",
    action: "Show the customer’s decision in two frames. Put the constraint in the first and the proof that resolves it in the second. Test whether a viewer can name the next step without reading a caption.",
    metric: "How many viewers can identify the offer and next step without prompting?",
  },
  "content-marketing": {
    intro: "Turn customer questions into buying guides, comparison pages and articles that lead to measurable enquiries.",
    action: "Use the customer’s question as the opening of a buying guide. Give the short answer first, illustrate the exception with an example and link to the page where a buyer can check their own request.",
    metric: "Track enquiries that start on the guide and repeated questions after readers reach the contact page.",
  },
  "reputation-management": {
    intro: "Review recurring complaints, agree who handles each type of reply and fix inaccurate information across customer channels.",
    action: "Group reviews by the promise customers say was missed. Compare complaints with the original confirmation and correct the promise wherever it appears before preparing a public response.",
    metric: "Compare recurring complaints about the same issue before and after the public correction.",
  },
  "brand-consultation": {
    intro: "Use customer interviews and lost sales to choose a market position, a value proposition and proof for your claims.",
    action: "Interview buyers who went ahead and buyers who walked away. Check whether certainty, price or speed decided the purchase before choosing a brand promise the team can keep.",
    metric: "Ask recent buyers to describe the main promise in their own words and compare it with the proposed positioning.",
  },
  "brand-identity-design": {
    intro: "Develop a visual identity with usable logo files, type, colour and examples for print, stores and mobile screens.",
    action: "Test the identity on the smallest confirmation screen and on a physical collection label. Check whether a customer recognises the same supplier and can still read the important detail at a glance.",
    metric: "Check recognition and legibility on a phone, a printed label and a single-colour proof.",
  },
  "ai-generated-videos": {
    intro: "Plan AI ad films with approved product references, a storyboard and distinct edits for the screens your customers use.",
    action: "Storyboard the decision from the buyer’s point of view. Use approved product references and real footage for site directions. Check logos, proportions and text against the source before exporting.",
    metric: "Compare completion rates by edit and verify product details frame by frame before release.",
  },
  "google-ads": {
    intro: "Our PPC management covers search terms, location targeting and conversion tracking from first click to qualified lead.",
    action: "Separate searches with an immediate deadline from research queries. Match each ad to the correct availability check. Compare matched locations in Google Ads with the actual destinations on completed orders before changing the target area.",
    metric: "Divide spend by qualified enquiries in the actual service area. Track requests from unsupported destinations separately.",
  },
  "meta-ads": {
    intro: "Run Facebook and Instagram ads with distinct creative tests, matched landing pages and checks on lead quality.",
    action: "Test a short demonstration against a still image answering the same question. Keep the offer and audience constant. Match purchases to order references so duplicate browser and server events do not inflate results.",
    metric: "Compare cost per confirmed order for each creative after matching event IDs with sales.",
  },
  "linkedin-ads": {
    intro: "Reach buying teams by role and company profile, then measure sales conversations from LinkedIn lead generation.",
    action: "Target the person managing a comparable business purchase. Ask for volume and required date in the lead form, then have sales distinguish procurement enquiries from personal requests.",
    metric: "Measure cost per accepted sales opportunity and record which enquiries failed the purchasing criteria.",
  },
  "amazon-ads": {
    intro: "Compare sponsored product spend with stock, search terms, returns and the margin on fulfilled Amazon orders.",
    action: "Check whether the product has a purchasable listing in the buyer’s Amazon store. Exclude searches for local services the listing cannot fulfil. Compare spend with contribution after returns for each advertised SKU.",
    metric: "Compare contribution after ad costs by product, separating branded searches from new demand.",
  },
  "flipkart-ads": {
    intro: "Select in-stock Flipkart listings and compare ad costs with completed orders after cancellations and returns.",
    action: "Review the Indian seller account, eligible listings and dispatch PIN codes before launch. Separate catalogue clicks from delivered units and check cancellations against the promised delivery date.",
    metric: "Check ad cost per delivered unit and the share of orders cancelled before dispatch.",
  },
  "blinkit-ads": {
    intro: "Match promoted packs to available Blinkit delivery zones and track sales during in-stock periods.",
    action: "Confirm the exact pack is available in the intended Indian delivery zones. Check availability at the times ads will run and pause unavailable variants before comparing sales by zone.",
    metric: "Compare units per in-stock hour with and without promotion in similar delivery zones.",
  },
  "myntra-ads": {
    intro: "Plan fashion campaigns around available styles and sizes. Review Myntra ad spend against retained orders after returns.",
    action: "Check eligible fashion listings and the size mix available to Indian shoppers. Test one collection at a time and compare retained sales after size exchanges and returns.",
    metric: "Compare retained revenue by style after returns and size exchanges have settled.",
  },
  "meesho-ads": {
    intro: "Choose a Meesho catalogue test and check contribution after advertising, shipping and returns.",
    action: "Choose products that can absorb shipping and return costs in India. Check the listing photo against the actual bundle and compare advertising spend with margin on delivered orders.",
    metric: "Track net contribution per delivered order after shipping, discounts and returns.",
  },
  "chatgpt-ads": {
    intro: "Check eligibility, targeting options and measurement before planning a paid test. Organic AI mentions are tracked separately.",
    action: "Confirm advertiser access, supported market and available reporting before budgeting. Use the question to test how clearly the landing page answers a buyer. Keep paid placements separate from organic AI mentions.",
    metric: "Compare confirmed conversions with the reporting available for the paid test. Keep unsupported attribution out of the total.",
  },
  "snapchat-ads": {
    intro: "Test vertical creative, mobile landing pages and purchase tracking for a clearly defined Snapchat audience.",
    action: "Show the buying constraint in the opening vertical frame and demonstrate the answer with sound off. Test the destination inside the mobile browser and follow the tap through to confirmation.",
    metric: "Check the drop from a swipe to a loaded page, then from a loaded page to a completed action.",
  },
  "seo-optimization": {
    intro: "Find out why pages lose organic traffic or fail to generate leads. Check indexing, search intent and local conversion paths.",
    action: "Answer the question on the most relevant product or location page. Check the indexed URL and internal links, then compare non-brand search queries with the enquiries that reached the local team.",
    metric: "Compare non-brand clicks and qualified enquiries for the same landing page over comparable periods.",
  },
  "social-media-marketing": {
    intro: "Build a publishing calendar from customer questions and track which posts prompt visits, bookings or sales.",
    action: "Turn the question into a pinned post with a dated answer and a link to current availability. Give the person handling comments a clear route for exceptions and keep personal order details private.",
    metric: "Track actions from the pinned post and how often followers still need clarification.",
  },
  "influencer-marketing": {
    intro: "Shortlist creators by audience location and fit, agree usage rights and trace referred purchases back to each collaboration.",
    action: "Choose a creator whose audience can use the offer. Have them show the full decision in context, disclose the partnership and send viewers to a tagged link for the option demonstrated.",
    metric: "Compare the cost of confirmed orders by creator, including fees, samples and usage rights.",
  },
  "ugc-video": {
    intro: "Brief creators on an actual buying question and produce demonstrable answers in short vertical videos.",
    action: "Give a creator the buying question and the real constraints. Record how they check the answer on a phone. Label commissioned demonstrations clearly and remove any unsupported claims about personal results.",
    metric: "Test whether viewers can explain the offer and compare onward actions from each opening clip.",
  },
  "vox-pop-videos": {
    intro: "Plan street interviews, participant consent, sound and edits around a specific audience question.",
    action: "Ask consenting participants what they would need to know before committing. Keep contrasting answers in the edit and identify the interview setting so a small sample is not mistaken for a citywide survey.",
    metric: "Count usable, consented responses by topic and check that the final edit preserves the intended meaning.",
  },
  "brand-generated-content": {
    intro: "Plan original footage, product demonstrations and reusable edits with clear approvals for each channel.",
    action: "Film a team member demonstrating the actual process. Pair a wide shot for context with a close-up of the decisive detail and assign someone to update the asset when the process changes.",
    metric: "Track approved assets actually used by the team and questions still missing a clear demonstration.",
  },
  "social-performance-combo": {
    intro: "Use organic audience feedback to plan paid creative tests and compare qualified outcomes across both channels.",
    action: "Use repeated questions in organic comments to choose the paid test. Send both versions to the same next step and compare qualified outcomes after removing enquiries that appear in both channels.",
    metric: "Compare cost per qualified customer across organic and paid journeys after removing duplicate contacts.",
  },
  "video-production": {
    intro: "Take a commercial from script and location planning through filming, editing, captions and channel-specific delivery.",
    action: "Plan the shoot around the moment a customer decides. Capture the actual place, the detail being checked and the confirmation. Verify the sequence with the operating team before editing shorter versions.",
    metric: "Check delivery against the shot list and compare viewer drop-off around the key demonstration.",
  },
  "website-development": {
    intro: "Build fast service and product pages with working enquiry forms, content controls and a tested migration plan.",
    action: "Build the eligibility check into the page before the main form. Keep the selection when visitors go back and test one valid and one unavailable request through to the staff notification.",
    metric: "Verify a valid request reaches staff once and an unsupported one receives a useful alternative.",
  },
  "app-development": {
    intro: "Define the first release, prototype the most important customer task and test it on the devices your audience uses.",
    action: "Prototype the decision as a short mobile flow. Save progress on interruption, show a clear pending state and confirm that a retry cannot create a second request.",
    metric: "Record completion rate after interruption and the number of duplicate requests on retry.",
  },
  "react-native-development": {
    intro: "Build shared iOS and Android journeys with separate testing for device features, notifications and app updates.",
    action: "Share the decision logic across platforms. Test date selection, backgrounding and return from a notification on both iOS and Android using the same example request.",
    metric: "Compare completion and crash rates for the same task on iOS and Android.",
  },
  "ios-development": {
    intro: "Plan iPhone workflows, TestFlight feedback and App Store delivery with accessible screens and reliable account recovery.",
    action: "Test the journey on a small iPhone with larger text enabled. Reopen a saved request from a notification and confirm the latest availability before the user commits.",
    metric: "Check the saved task can be resumed with larger text and the final selection stays readable.",
  },
  "android-development": {
    intro: "Build and test Android workflows across screen sizes, memory limits and interrupted connections.",
    action: "Run the journey on a lower-memory Android phone. Switch apps mid-request, reopen the form and verify that the selection survives a weak connection without duplicate submission.",
    metric: "Verify progress survives process recreation and the request is sent only once after reconnecting.",
  },
  "ui-ux-design": {
    intro: "Identify where buyers hesitate and test a clickable prototype before committing to development.",
    action: "Ask a first-time visitor to find the answer without directions. Record where they hesitate and prototype the unavailable state alongside the successful path before development.",
    metric: "Measure unaided completion, time on task and wrong turns in the revised prototype.",
  },
  "frontend-development": {
    intro: "Implement responsive layouts, accessible interactions and performance budgets for frequently used screens.",
    action: "Place the key decision in readable HTML. Keep controls usable with a keyboard and show an accessible status update when a selection changes the available options.",
    metric: "Check keyboard completion, layout stability and response time after changing a selection.",
  },
  "backend-development": {
    intro: "Design APIs, data models and background tasks around expected traffic, recovery and reliable fulfilment.",
    action: "Model the request, availability and confirmation as separate states. Check the result when two customers request the final slot at once and ensure only a confirmed request triggers fulfilment.",
    metric: "Reconcile confirmed requests with available capacity and check for duplicate fulfilment records.",
  },
  "authentication-api-development": {
    intro: "Plan account access, sign-in, recovery and API permissions for customers, staff and administrators.",
    action: "Define what a guest, signed-in buyer and staff member may see or change. Preserve the pending request across sign-in and confirm that edits follow the correct account permissions.",
    metric: "Verify each role can complete its authorised task and that sign-out ends access to account details.",
  },
  "threejs-development": {
    intro: "Build interactive 3D product views with mobile performance checks and a lightweight fallback.",
    action: "Use an interactive view only if size, fit or layout affects the decision. Add labelled dimensions and an equivalent static view, then compare task completion on slower phones.",
    metric: "Compare successful decisions with and without the viewer and record first-load time on mobile.",
  },
  "shopify-development": {
    intro: "Custom Shopify development covers Liquid themes, product variants, app integrations and checkout testing.",
    action: "Carry the selected variant and fulfilment choice from product page to checkout. Test a mixed basket, a sold-out variant and an unsupported destination before publishing the theme.",
    metric: "Match variant, quantity and delivery choices across the basket, order and confirmation.",
  },
  "woocommerce-development": {
    intro: "Connect product variations, shipping, payments and order notifications in a maintainable WooCommerce store.",
    action: "Check shipping zones and product restrictions against the buyer’s request. Test a guest purchase and confirm the total, payment status and fulfilment choice match the order email.",
    metric: "Reconcile checkout totals, payment records and order emails across supported shipping zones.",
  },
  "wix-development": {
    intro: "Create editable Wix pages and collections with mobile layouts and tested enquiry routing.",
    action: "Store frequently changing details in one editable collection. Connect the relevant page and enquiry form, then ask a staff member to update the offer and preview it on mobile.",
    metric: "Time a routine content update and confirm the published page and form show the same details.",
  },
  "ai-chatbot-development": {
    intro: "Build a support assistant around approved sources, clear limits and reliable handover to a person.",
    action: "Give the assistant approved policy text and live availability only where an integration exists. Test an incomplete request and a conflicting answer. Hand unresolved cases to staff with the customer’s permission.",
    metric: "Count correct answers, appropriate escalations and unsupported promises against reviewed examples.",
  },
  "ai-powered-website-development": {
    intro: "Add guided search or recommendations using current product data, with a manual alternative for uncertain answers.",
    action: "Use AI to clarify the buyer’s request, then check constraints against the actual catalogue or schedule. Provide a manual route when the data is missing and review unanswered questions with staff.",
    metric: "Measure recommendations that match live constraints and completion through the manual fallback.",
  },
  "google-my-business-audit": {
    intro: "Review Google Business Profile eligibility, ownership, visibility and inconsistencies across Maps and your website.",
    action: "Check whether customers visit a staffed location or the business travels to them. Compare the profile, website and customer confirmations for inconsistent hours, contact details or directions.",
    metric: "List verified corrections and unresolved differences across the public profile, website and actual customer journey.",
  },
  "gmb-suspension-recovery": {
    intro: "Review the suspension notice, check listing details and prepare evidence for an eligible Google Business Profile appeal.",
    action: "Check the reason shown by Google and compare public details with current business records. Verify eligibility before preparing an appeal. Never create a replacement listing to get around a restriction.",
    metric: "Track evidence supplied, appeal status and the public profile outcome as separate milestones.",
  },
  "gmb-account-restriction-fix": {
    intro: "Identify the affected Google account and managed profiles, then plan the appropriate review steps.",
    action: "Identify which account received the restriction and which business profiles it manages. Record the affected locations and follow the account review route before making unrelated listing edits.",
    metric: "Record the account decision and confirm each affected location’s management access separately.",
  },
  "gmb-verification-fix": {
    intro: "Check business details and prepare for the verification options offered to your listing by Google.",
    action: "Check the exact business name, location and operating model against the verification options Google offers. Have the authorised owner complete any private verification steps directly.",
    metric: "Record the verification status shown to the owner and any unresolved business detail.",
  },
  "gmb-listing-not-showing": {
    intro: "Distinguish a missing business listing from weak local visibility using profile status, Maps and real search queries.",
    action: "Compare a search for the exact business name with a category search from the relevant area. Check profile status and visible details before treating a ranking difference as a missing listing.",
    metric: "Repeat the exact searches from the same locations and record profile visibility separately from position.",
  },
  "duplicate-listing-ownership-fix": {
    intro: "Map duplicate listings, identify the correct owner and plan access or merge requests for eligible profiles.",
    action: "Collect Maps links for each apparent duplicate and check whether they represent different eligible locations. Confirm who owns the correct record before requesting access or a merge.",
    metric: "Check the surviving Maps URL, correct owner access and public contact information.",
  },
  "gmb-rejected-updates-fix": {
    intro: "Compare the rejected profile edit with public records and prepare supporting evidence for a correction.",
    action: "Compare the rejected field with what customers see on the website and at the premises. Record the previous value, proposed correction and supporting evidence for a focused review.",
    metric: "Compare the requested field with the value Google actually displays after review.",
  },
  "website-audit": {
    intro: "Trace the path from a search result to an enquiry and prioritise technical fixes by their effect on customer tasks.",
    action: "Follow the customer’s question from search result to confirmation on a phone. Record the first point where the answer becomes unclear or the next action fails and prioritise that fix.",
    metric: "Prioritise reproducible issues that block an enquiry and retest the complete path after each fix.",
  },
  "website-speed-core-web-vitals-audit": {
    intro: "Compare real visitor data with lab tests to identify slow rendering, delayed interaction and shifting layouts.",
    action: "Test the page that answers the question on mobile. Inspect the largest visible element, delayed responses and layout shifts. Separate field measurements from simulated tests.",
    metric: "Compare loading, interaction and layout metrics by device under equivalent conditions.",
  },
  "mobile-responsive-website-audit": {
    intro: "Test navigation, forms and checkout on small screens, including zoom, orientation changes and the mobile keyboard.",
    action: "Check the decision with the keyboard open and text enlarged. Look for clipped choices, sticky controls covering the answer and fields that lose progress after rotation.",
    metric: "Count blocked steps across screen sizes and repeat them with the keyboard displayed.",
  },
  "technical-seo-indexing-audit": {
    intro: "Find crawl, canonical, rendering and internal linking problems that keep important pages out of search.",
    action: "Inspect the intended landing URL, its canonical target, robots directives and internal links. Compare the rendered answer with the page selected in Search Console before requesting another crawl.",
    metric: "Compare intended URLs with crawled URLs, selected canonicals and changes in index coverage.",
  },
  "broken-links-redirect-audit": {
    intro: "Find dead links, redirect chains and lost destinations before a redesign or migration affects organic traffic.",
    action: "Follow links from older offers to the current answer. Check that bookmarks and campaign links reach the relevant destination directly and preserve meaningful selections.",
    metric: "Count dead internal links, redirect chains and destinations that fail to preserve the original intent.",
  },
  "website-security-ssl-audit": {
    intro: "Review public HTTPS coverage, certificate renewal and mixed content across customer-facing pages.",
    action: "Review certificate coverage, HTTPS redirects and mixed content across the public enquiry journey. Confirm the form submits to the intended secure destination.",
    metric: "Record unresolved certificate and mixed-content warnings by hostname and confirm the owner for each renewal.",
  },
  "website-forms-conversion-audit": {
    intro: "Trace test enquiries from form validation to the correct inbox and find where genuine requests are lost.",
    action: "Use an agreed test record to follow the selection from form to inbox. Check the confirmation message against what staff actually receive, including any changed details.",
    metric: "Reconcile successful test submissions with unique records received by the intended team.",
  },
  "analytics-conversion-tracking-audit": {
    intro: "Reconcile analytics events with actual lead and order records to find missing or duplicate conversions.",
    action: "Define which step is a request and which is a confirmed outcome. Reconcile a test reference with analytics, honour consent choices and exclude personal details from event values.",
    metric: "Compare consented test completions with recorded events and list missing or duplicate references.",
  },
  "website-accessibility-audit": {
    intro: "Test essential journeys with keyboard navigation, zoom and assistive technology, then prioritise barriers by impact.",
    action: "Complete the decision using a keyboard and screen reader. Check that errors identify the affected field and that availability changes are announced without relying on colour.",
    metric: "Retest blocked tasks using the same assistive technology and document remaining barriers.",
  },
  "local-seo-location-pages-audit": {
    intro: "Compare location pages, Maps listings and service boundaries to identify duplication and missing local answers.",
    action: "Compare the answer across nearby service areas. Check that each page reflects actual coverage, hours and handover options. Combine pages where the customer would make exactly the same decision.",
    metric: "Count pages with verified coverage, distinct buying information and a working local contact path.",
  },
  "geo-ai-search-visibility-audit": {
    intro: "Review answers, citations and inaccuracies across AI search tools using a repeatable set of buyer questions.",
    action: "Try the customer question across search and AI tools. Record dates, cited URLs and inaccurate claims. Check whether the public page gives a verifiable answer and repeat under comparable conditions.",
    metric: "Report factual errors, source links and repeat observations using dated prompts and consistent locations.",
  },
  "content-structured-data-audit": {
    intro: "Compare visible claims with structured data and identify inconsistent entities, missing context and stale information.",
    action: "Compare the answer on the page with the facts in its structured data. Correct stale availability, conflicting names and unsupported claims before validating the markup.",
    metric: "Check each marked-up claim against the visible page and rerun validation after publication.",
  },
  "ecommerce-checkout-audit": {
    intro: "Test product choice, shipping, discounts and payment through to order confirmation on mobile and desktop.",
    action: "Run an eligible and an unsupported order through a test checkout. Compare the final price, availability and delivery method with the original promise on the product page.",
    metric: "Record where checkout fails by device, payment method and delivery area.",
  },
  "website-maintenance": {
    intro: "Agree on routine updates, recovery checks, monitoring and who responds when a customer journey breaks.",
    action: "Assign an owner to keep the answer current. Include the buying path in release checks and record the last successful test along with the change that triggered it.",
    metric: "Track overdue work and confirm critical customer journeys pass after releases.",
  },
  "website-updates-plugin-maintenance": {
    intro: "Test updates on staging, check compatibility and document the rollback plan before releasing changes.",
    action: "Rehearse updates in staging with a saved customer journey. Compare form behaviour and confirmation details before and after each change and record a rollback point.",
    metric: "Record compatibility failures and successful regression checks for each release.",
  },
  "website-backup-restore-support": {
    intro: "Check backup coverage and rehearse recovery in isolation so the team knows what can be restored and when.",
    action: "Restore a backup to an isolated test environment. Verify the page, supporting files and a test request are consistent before recording the recovery time.",
    metric: "Compare measured restore time and the latest recovered record with the agreed recovery targets.",
  },
  "website-bug-fixes-technical-support": {
    intro: "Reproduce customer-facing errors, prioritise the broken steps and retest the fix on affected devices.",
    action: "Reproduce the failed step with anonymised inputs and record device, browser and expected result. Repeat the original journey after the fix and check a related edge case.",
    metric: "Verify the original issue is resolved and record repeat reports against the same release.",
  },
  "website-uptime-error-monitoring": {
    intro: "Monitor important customer actions alongside page availability and route alerts to the team that can respond.",
    action: "Monitor the page and the availability lookup separately. Alert the person who can act when the page loads but a customer cannot complete the next step.",
    metric: "Compare detection and recovery times for failed actions and full outages separately.",
  },
  "website-security-maintenance": {
    intro: "Maintain access reviews, updates and recovery checks with clear ownership and follow-up for outstanding issues.",
    action: "Review who can change public offers and customer records. Maintain updates, access reviews and recovery checks, with a named owner for follow-up.",
    metric: "Track outstanding updates, access reviews and confirmed recovery checks against agreed dates.",
  },
  "website-content-product-updates": {
    intro: "Keep prices, availability, product variants and service information consistent across customer touchpoints.",
    action: "Keep price, options and restrictions in one maintained record. Check the product page, search preview and confirmation after an update, especially when an option expires.",
    metric: "Check how long changes take to publish and count conflicting values after publication.",
  },
  "website-performance-maintenance": {
    intro: "Watch key pages for slowdowns after releases and verify improvements against a consistent device baseline.",
    action: "Record loading and interaction times on the decision page before releases. Retest with the same device profile and identify the change responsible for any regression.",
    metric: "Compare field trends with release dates and retest any reported regression under the same conditions.",
  },
  "ongoing-seo-geo-maintenance": {
    intro: "Track search demand and AI citations over time, refresh important answers and measure qualified organic enquiries.",
    action: "Track the customer question and related searches over time. Refresh the source page when facts change, then compare search clicks, attributed enquiries and observed AI citations separately.",
    metric: "Compare search clicks, verified enquiries and citation changes by topic over matching periods.",
  },
  "hosting-domain-ssl-support": {
    intro: "Coordinate hosting changes, domain renewals, DNS checks and certificate coverage without losing critical customer links.",
    action: "Check domain renewal, HTTPS coverage and the destination of public links after hosting changes. Confirm that enquiry notifications still reach staff after the move.",
    metric: "Verify renewal dates, HTTPS availability and successful test notifications after changes.",
  },
};

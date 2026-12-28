// External references describe public tools or calendars, never client results.
// The four strategies are editorial recommendations for different service families.
export const guidance = {
  india: {
    reference: ["India Post", "https://www.indiapost.gov.in/locate-postoffice"],
    fact: "India Post lets you look up a post office by a six-digit PIN code. Your own team still needs to confirm which addresses it serves.",
    reach: "Separate store visits from delivery searches. Match PIN codes to the actual service area and compare confirmed enquiries by branch.",
    story: "Review the wording customers use in calls and WhatsApp messages. Test Hindi and English versions where relevant, with the same price and offer in both.",
    build: "Give visitors a PIN code check before they enter a full address. Keep store pickup available when home delivery is outside the agreed area.",
    care: "Check a supported PIN code and a nearby unsupported one on mobile. Confirm that each request reaches the right branch or receives a useful next step.",
  },
  "united-states": {
    reference: ["USPS ZIP Code Lookup", "https://postalpro.usps.com/zip-code-lookup"],
    fact: "USPS can match a street address, city and state to a ZIP Code. A ZIP Code alone does not confirm that a business can fulfil an order.",
    reach: "Use ZIP-level coverage from your team to separate local enquiries from out-of-area interest. Schedule calls in the receiving office’s time zone.",
    story: "Check local wording and US spelling with the reviewer who handles customer enquiries. Give time-sensitive offers a named time zone and a clear closing date.",
    build: "Support US state abbreviations and preserve leading zeros in ZIP Codes. Show appointment times in the branch’s time zone before asking for confirmation.",
    care: "Test requests around the service boundary and across time zones. Check the time shown to the customer against the timestamp received by the US team.",
  },
  australia: {
    reference: ["Australia Post", "https://auspost.com.au/postcode/postcode-finder"],
    fact: "Australia Post lists postcodes by town or suburb. For a delivery estimate, confirm the suburb and state with the carrier before promising a date.",
    reach: "Group Australian enquiries by suburb and postcode. Compare metro and regional orders separately when freight charges or lead times differ.",
    story: "Write the metro and regional versions around the delivery promise each team can meet. Confirm local pickup terms and Australian dollar prices before release.",
    build: "Ask for suburb, state and postcode together. Show regional freight costs and collection alternatives before the visitor commits to a date.",
    care: "Test one metro and one regional address after each relevant change. Confirm that freight, dispatch time and order emails agree across state boundaries.",
  },
  singapore: {
    reference: ["SingPost", "https://www.singpost.com/find-postal-code"],
    fact: "SingPost supports postal code searches by address or building name. A building match still leaves the unit and receiving point to confirm.",
    reach: "Compare enquiries from the intended estate with requests from elsewhere in Singapore. Give collection and building delivery their own calls to action.",
    story: "Show the correct entrance or collection counter for a Singapore handover. Check local place names, captions and building directions with the on-site team.",
    build: "Keep building, block and unit details separate. Let visitors check a Singapore postal code without losing a selected time or collection point.",
    care: "Check how block and unit numbers reach the fulfilment team. Verify that the booking, confirmation and dispatch record retain the same Singapore address.",
  },
  "united-arab-emirates": {
    reference: ["UAE Government", "https://u.ae/en/about-uae/fact-sheet"],
    fact: "Arabic is the official language of the UAE. The right language for an offer depends on who will read it and which languages your team can support.",
    reach: "Separate enquiries by emirate and language where the team can respond in both Arabic and English. Compare booked visits before reallocating spend.",
    story: "Agree on Arabic and English versions with the local reviewer. Check right-to-left layouts, on-screen numbers and AED prices in the final format.",
    build: "Confirm the emirate and building location before offering a slot. For bilingual journeys, check that Arabic and English screens preserve the same selection.",
    care: "Test contact routes for each supported emirate. Where Arabic is enabled, verify right-to-left forms, confirmations and the record received by staff.",
  },
  "united-kingdom": {
    reference: ["GOV.UK bank holidays", "https://www.gov.uk/bank-holidays"],
    fact: "GOV.UK publishes separate bank holiday calendars for England and Wales, Scotland, and Northern Ireland. Check actual branch hours before advertising availability.",
    reach: "Separate postcode areas with different service windows. Adjust UK campaign dates to local bank holidays and compare enquiries when staff can respond.",
    story: "Review UK spelling, prices in pounds and local terminology. Check each release date against the relevant bank holiday calendar and confirm branch opening times.",
    build: "Accept UK postcodes with or without a space. Check the available booking and delivery dates against the right calendar for each part of the UK.",
    care: "Test a normal working day and a local bank holiday. Confirm dates, UK postcode handling and customer notifications after the change.",
  },
};

// Use release schedules rather than postal guidance for technical work.
export const releases = {
  india: {
    reference: ["CSIR–National Physical Laboratory", "https://nplindia.in/clockcode/html/index.php"],
    fact: "Indian Standard Time is UTC+5:30. We use IST for sign-off and record the time zone in release notes.",
    strategy: "Agree on a low-traffic window in IST. Record the last working version and confirm who can pause the release if a customer request fails.",
  },
  "united-states": {
    reference: ["NIST official US time", "https://www.time.gov/"],
    fact: "US time zones differ. Use the time at the affected branch for maintenance notices and record the offset in incident reports.",
    strategy: "Compare traffic by US time zone before booking a change. Confirm who can check the first transaction during local business hours.",
  },
  australia: {
    reference: ["Fair Work Ombudsman", "https://www.fairwork.gov.au/employment-conditions/public-holidays"],
    fact: "Australian public holidays can vary by state or territory. Confirm local support cover before scheduling a release.",
    strategy: "Plan changes in the affected state’s local time. Check holiday staffing and agree on a recovery window before the next shift begins.",
  },
  singapore: {
    reference: ["Ministry of Manpower", "https://www.mom.gov.sg/employment-practices/public-holidays"],
    fact: "Singapore’s Ministry of Manpower publishes the public holiday calendar. Use it alongside the support roster when choosing a launch date.",
    strategy: "Set a Singapore time window for approval and recovery. Check who can verify the live journey if the release falls near a public holiday.",
  },
  "united-arab-emirates": {
    reference: ["UAE Government", "https://u.ae/information-and-services/public-holidays-and-religious-affairs/public-holidays"],
    fact: "Some UAE holiday dates depend on moon sighting. Reconfirm the support window before a release near Eid.",
    strategy: "Plan the release around confirmed UAE support hours. Test each published language and check the records received by the local team.",
  },
  "united-kingdom": {
    reference: guidance["united-kingdom"].reference,
    fact: guidance["united-kingdom"].fact,
    strategy: "Confirm support cover against the bank holiday calendar for the affected UK nation. Schedule a recovery window before the branch reopens.",
  },
};

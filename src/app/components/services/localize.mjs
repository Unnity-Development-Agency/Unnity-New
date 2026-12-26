export function localize(value, city) {
  if (!city) return value;
  if (Array.isArray(value)) return value.map(item => localize(item, city));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, city)]));
  }
  if (typeof value !== "string") return value;
  return value.replace("Delhi NCR, including Gurugram, Noida and Faridabad", city)
    .replace("every Delhi NCR city", "each area of " + city)
    .replaceAll("Delhi NCR", city)
    .replace("a clinic in Noida", "a clinic in " + city)
    .replace("enquiries from Gurugram", "enquiries beyond its catchment");
}

export function localFaqs(service, city, countryName) {
  if (countryName) {
    service.faqs = service.faqs.filter(([question, answer]) => !/Delhi|Noida|Gurugram|Faridabad|Ghaziabad/.test(question + answer));
    service.faqs.push([`How do you work with businesses in ${city}?`, `Our New Delhi team coordinates remotely with businesses in ${city}, ${countryName}. We agree the scope, time-zone overlap, access requirements and review schedule before work begins.`]);
  } else {
    service.faqs = service.faqs.filter(([, answer]) => !answer.includes("Greater Noida"));
  service.faqs.push([
    `How do we start a ${service.name} project in ${city}?`,
    `Share the audience you serve in ${city}, your launch date and any existing work on ${service.capabilities[0][0].toLowerCase()}. Our New Delhi team can review the brief remotely. Confirm any site visits, travel costs and approvals before booking.`,
  ]);
  }
  return service.faqs;
}

import { targetsIndia } from "./market-plan.mjs";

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
  // Remove the original NCR coverage answer, not valid examples in Noida or Gurugram.
  service.faqs = service.faqs.filter(([, answer]) => !answer.includes("Greater Noida"));
  if (countryName) {
    service.faqs.push(targetsIndia(service.slug, countryName)
      ? [`Can a team in ${city} manage ${service.name} for India?`, "We can review an eligible Indian seller account remotely with your team. Check seller permissions, stock and supported delivery areas in India before agreeing on a campaign."]
      : [`How do you deliver ${service.name} for businesses in ${city}?`, `Our New Delhi team works remotely with you in ${city}, ${countryName}. Share your priorities for ${service.capabilities[0][0].toLowerCase()} and a local point of contact. We agree on review times and who can approve changes before work begins.`]);
  } else {
    service.faqs.push([
      `How do we get started with ${service.name} in ${city}?`,
      `Share the audience you serve in ${city}, your launch date and any existing work on ${service.capabilities[0][0].toLowerCase()}. Our New Delhi team can review the brief remotely. Confirm any site visits, travel costs and approvals before booking.`,
    ]);
  }
  return service.faqs;
}

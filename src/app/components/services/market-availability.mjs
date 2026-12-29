const indiaMarketplaces = new Set(["flipkart-ads", "blinkit-ads", "myntra-ads", "meesho-ads"]);

export function targetsIndia(slug, country) {
  return Boolean(country && country !== "india" && country !== "India" && indiaMarketplaces.has(slug));
}

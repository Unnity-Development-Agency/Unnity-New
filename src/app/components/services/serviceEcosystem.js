const families = [
  ["meta", "Meta", null, ["instagram", "facebook", "whatsapp", "messenger"]],
  ["google", "Google", null, ["youtube", "googleads", "googleanalytics", "googlesearchconsole", "googlesheets"]],
  ["openai", "OpenAI", null, ["chatgpt"]],
  [null, "Social networks", "social-media-marketing", ["linkedin", "snapchat", "pinterest"]],
  [null, "Marketplaces", null, ["amazon", "flipkart", "myntra", "meesho", "blinkit"]],
  [null, "Design & production", "creative-communication", ["figma", "canva", "blender", "davinciresolve", "threejs", "webgl"]],
  [null, "Frontend", "frontend-development", ["react", "nextjs", "javascript", "typescript", "tailwindcss"]],
  [null, "Backend & APIs", "backend-development", ["nodejs", "express", "python", "graphql"]],
  [null, "Authentication", "authentication-api-development", ["firebase", "supabase", "oauth"]],
  [null, "Databases", "backend-development", ["postgresql", "mongodb", "mysql", "redis"]],
  [null, "Server & deployment", "backend-development", ["render", "vercel", "docker", "googlecloud"]],
  [null, "Version control", "backend-development", ["git", "github"]],
  [null, "AI integration", "ai-powered-website-development", ["chatgpt", "gemini", "openai"]],
  [null, "Commerce & CMS", null, ["shopify", "liquid", "woocommerce", "wordpress", "wix"]],
  [null, "Customer management", null, ["hubspot"]],
];

const names = {
  gemini: "Gemini", chatgpt: "ChatGPT", github: "GitHub", vercel: "Vercel", render: "Render", googlecloud: "Google Cloud",
  instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", pinterest: "Pinterest",
  snapchat: "Snapchat", whatsapp: "WhatsApp", messenger: "Messenger", youtube: "YouTube",
  google: "Google", meta: "Meta", googleanalytics: "Analytics", googlesearchconsole: "Search Console",
  googleads: "Google Ads", googlesheets: "Sheets", react: "React", nextjs: "Next.js",
  javascript: "JavaScript", typescript: "TypeScript", tailwindcss: "Tailwind CSS",
  nodejs: "Node.js", express: "Express", python: "Python", graphql: "GraphQL",
  firebase: "Firebase", supabase: "Supabase", postgresql: "PostgreSQL", mongodb: "MongoDB",
  mysql: "MySQL", redis: "Redis", docker: "Docker", git: "Git", threejs: "Three.js",
  blender: "Blender", figma: "Figma", openai: "OpenAI", shopify: "Shopify",
  woocommerce: "WooCommerce", wordpress: "WordPress", wix: "Wix",
};

const aliases = { "Flipkart Ads": "flipkart", "Myntra Ads": "myntra", "Meesho Ads": "meesho", "Blinkit Ads": "blinkit", Liquid: "liquid", WebGL: "webgl", "OAuth / OIDC": "oauth" };
const websiteStack = [
  "react", "javascript", "nextjs", "typescript", "tailwindcss", "nodejs", "express", "python",
  "graphql", "firebase", "supabase", "postgresql", "mongodb", "mysql", "redis", "docker", "git",
  "threejs", "blender", "figma", "openai", "shopify", "woocommerce", "wordpress", "wix",
];

export function ecosystemGroups(service, heroLogos = []) {
  const tools = new Map();
  for (const tool of service.tools) {
    const id = tool.logo || aliases[tool.name] || tool.name;
    tools.set(id, { ...tool, logo: id, name: names[id] || tool.name });
  }
  for (const logo of [...heroLogos, ...(service.slug === "website-development" ? websiteStack : [])]) {
    if (!tools.has(logo)) tools.set(logo, { logo, name: names[logo] || logo });
  }
  // Meta channels are siblings. A Google channel belongs only in the Google branch.
  if (tools.has("meta") || tools.has("instagram") || tools.has("facebook")) {
    for (const logo of ["instagram", "facebook"]) {
      if (!tools.has(logo)) tools.set(logo, { logo, name: names[logo] });
    }
  }
  if (tools.has("docker") || tools.has("git") || ["frontend-development", "backend-development"].includes(service.slug)) {
    for (const logo of ["render", "vercel", "docker", "git", "github"]) {
      if (!tools.has(logo)) tools.set(logo, { logo, name: names[logo] });
    }
    if (service.slug === "backend-development" || service.slug === "website-development") {
      tools.set("googlecloud", { logo: "googlecloud", name: names.googlecloud });
    }
  }
  const aiIntegration = ["website-development", "ai-chatbot-development", "ai-powered-website-development"].includes(service.slug);
  if (aiIntegration) {
    tools.delete("openai");
    for (const logo of ["chatgpt", "gemini"]) tools.set(logo, { logo, name: names[logo] });
  }
  if (tools.has("figma") && !service.slug.includes("development")) tools.set("canva", { logo: "canva", name: "Canva" });
  const groups = [];
  for (const [parent, title, route, members] of families) {
    if (parent === "openai" && aiIntegration) continue;
    const children = members.filter(id => tools.has(id)).map(id => tools.get(id));
    if (!children.length && (parent === "openai" || !tools.has(parent))) continue;
    if (parent) tools.delete(parent);
    for (const child of children) tools.delete(child.logo);
    const design = title === "Design & production" && children.every(tool => ["figma", "canva"].includes(tool.logo));
    groups.push({ parent, title: design ? "Design" : title, route: design ? null : route === service.slug ? null : route, children });
  }
  if (tools.size) groups.push({ title: "Other tools", children: [...tools.values()] });
  if (service.slug === "website-development") {
    const order = ["Frontend", "Backend & APIs", "Authentication", "Databases", "Server & deployment", "Version control", "Design & production", "AI integration", "Commerce & CMS"];
    groups.sort((a, b) => order.indexOf(a.title) - order.indexOf(b.title));
  }
  return groups;
}

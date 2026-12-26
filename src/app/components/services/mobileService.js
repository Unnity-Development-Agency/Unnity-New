import catalogue from "./service-catalogue.json" with { type: "json" };

export function mobileService(slug, capabilities, solutions, ...platformFaqs) {
  const item = catalogue.find(entry => entry.slug === slug);
  const platform = item.name.replace(" Development", "");
  const signals = capabilities.slice(0, 3).map(([name]) => name);
  return {
    ...item,
    seoTitle: item.name + " Services in Delhi NCR",
    description: item.summary,
    intro: item.summary,
    heroVisual: { initial: platform[0].toUpperCase() },
    cta: "Discuss your " + platform + " app",
    signals,
    capabilities,
    tools: capabilities.map(([name, role, logo]) => ({ name, role, logo })),
    solutions,
    solutionsIntro: "Explore how your " + platform + " app could fit your customers’ routines or your team’s daily work.",
    photography: {
      primary: "/images/services/process-development.webp",
      primaryAlt: "Developer working on application code",
      secondary: "/images/services/process-design.webp",
      secondaryAlt: "Designer reviewing a digital layout",
    },
    process: [
      ["Define the first release", `What belongs in the first ${platform} release?` + " Choose the customer journey to test first, the devices to support and the systems the app needs to connect to."],
      ["Review the prototype", "How should the app respond when permission is declined? Walk through the main screens, including permission prompts, empty states and recovery after a failed request."],
      ["Build and test", "Can a customer finish the task on a slow connection? Review working builds on agreed devices and check the main journey with realistic data and network conditions."],
      ["Prepare the release", "What will your team need to publish the app? Confirm account ownership, release notes, store assets and a plan for addressing feedback after launch."],
    ],
    reasons: [
      ["A build you can try", "Review the " + platform + " app on a real device before committing to the next set of features."],
      ["Clear integration requirements", "Identify which APIs already exist and which changes your backend team needs to schedule."],
      ["Ownership after launch", "Receive the source code, build instructions and a list of services that need ongoing access."],
    ],
    faqs: [
      ...platformFaqs,
      ["What do you need to estimate our " + platform + " app?", "Share your essential screens, device requirements, existing APIs and launch plans. We can then separate the first release from optional features."],
      ["Can you work with our team in Delhi NCR?", "Yes. Our New Delhi team can coordinate product reviews and test builds with businesses across Delhi NCR."],
    ],
  };
}

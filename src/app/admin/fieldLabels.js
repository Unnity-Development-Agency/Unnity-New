const labels = {
  breadcrumb: "Breadcrumb · Services link",
  breadcrumbName: "Breadcrumb · Current service",
  eyebrow: "Small label above the main heading",
  title: "Main heading · First line",
  accent: "Main heading · Highlighted line",
  intro: "Introduction below the main heading",
  primary: "First button below the introduction",
  secondary: "Second button below the introduction",
  solutionsLabel: "Label above the solutions heading",
  solutionsMenu: "Solution picker button",
  solutionsTitle: "Solutions heading",
  solutionsIntro: "Paragraph below the solutions heading",
  scopeLabel: "Service and location above the heading",
  scopeTitle: "Heading above the included services",
  scopeAction: "Email button on every service card",
  techTitle: "Heading above the technology logos",
  techIntro: "Description above the technology logos",
  whyLabel: "Company and location above the heading",
  whyTitle: "Why choose Unnity · Heading",
  whyIntro: "Overview paragraph · Mobile note text",
  whyNote: "Mobile note · Heading beside the lightbulb",
  processLabel: "Label above the process heading",
  processTitle: "Heading above the process steps",
  briefLabel: "City and project label",
  briefTitle: "Local example · Main heading",
  briefLink: "Link back to the city’s services",
  focusTitle: "Project focus · Heading",
  focus: "Project focus · First paragraph",
  action: "Project focus · Recommended action",
  measureLabel: "Measurement line · Bold label",
  measure: "Measurement line · Details",
  quoteTitle: "Project scope · Heading",
  quote: "Project scope · Closing paragraph",
  faqLabel: "Small label above the FAQ heading",
  faqTitle: "FAQ section heading",
  faqIntro: "Introduction above the questions",
  contactLabel: "Label above the enquiry heading",
  contactTitle: "Enquiry banner · Heading",
  contactText: "Enquiry banner · Supporting paragraph",
  contactButton: "Email enquiry button",
  book: "Meeting booking link",
  directoryLink: "All services link at the bottom",
  directoryLabel: "Label above the service directory",
  directoryTitle: "Heading above the category filters",
  directoryIntro: "Instructions above the search box",
  planningLabel: "Label above project planning",
  planningTitle: "Project planning · Heading",
  planningText: "Project planning · Main paragraph",
  planningHint: "Project planning · Supporting line",
  websiteLink: "Website development link",
  socialLink: "Social campaign link",
  filmLink: "AI films link",
  uses2Text: "Closing question above the contact link",
  delivery8Text: "Delivery terms below the format cards",
};

const groups = {
  faq: "FAQ",
  solution: "Solution",
  scope: "Service card",
  step: "Process step",
  reason: "Reason",
  filmStep: "Production step",
  case: "Use case",
  film: "Film",
};

export function fieldName(field, values) {
  const { key, label } = field;
  if (labels[key]) return labels[key];
  if (key.startsWith("signal"))
    return "Highlight below the hero buttons · " + (Number(key.slice(6)) + 1);
  const pair =
    /^(faq|solution|scope|step|reason|filmStep|case|film)(\d+)(Title|Text)$/.exec(
      key,
    );
  if (pair) {
    const [, group, index, type] = pair;
    const part =
      group === "faq"
        ? type === "Title"
          ? "Question"
          : "Answer"
        : type === "Title"
          ? "Heading"
          : "Description";
    const text = values[group + index + "Title"] || "";
    return (
      groups[group] + " " + (Number(index) + 1) + " · " + part + " — " + text
    );
  }
  const film =
    /^(uses|production|gallery|delivery|approach)(\d+)(Title|Text)$/.exec(key);
  if (film) {
    const [, group, n] = film;
    if (n === "0") return "Section heading";
    if (n === "1") return "Introduction below the section heading";
    const stride = group === "approach" ? 3 : 2;
    const offset = (Number(n) - 2) % stride;
    return (
      values[group + (Number(n) - offset) + "Title"] +
      " · " +
      ["Heading", "Description", "Example"][offset]
    );
  }
  return label || key;
}

const titles = {
  Solutions: "solutionsTitle",
  "What’s included": "scopeTitle",
  "Technology stack": "techTitle",
  "Why choose Unnity": "whyTitle",
  Process: "processTitle",
  "Local project brief": "briefTitle",
  "Frequently asked questions": "faqTitle",
  Contact: "contactTitle",
  "Project planning": "planningTitle",
  "Service directory": "directoryTitle",
  "Film gallery": "gallery0Title",
  "Use cases": "uses0Title",
  "Production approach": "approach0Title",
  "Film process": "production0Title",
  "Campaign delivery": "delivery0Title",
};
export function sectionTitle(section, values) {
  const key =
    titles[section.name] ||
    section.fields.find((f) => f.label === "Category heading")?.key;
  if (section.name === "Hero" || section.name === "Film hero")
    return "Hero · " + values.title;
  return values[key] || section.name;
}

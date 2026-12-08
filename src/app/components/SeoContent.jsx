"use client";

/* ---------------------------------------------------------------
   EDIT ONLY THIS PART.
   In any text:  **bold keyword**   and   [[underlined keyword]]
   Add or remove cards freely, the grid adjusts itself.
---------------------------------------------------------------- */
const HEADING = "Digital marketing, SEO and creative services across India";

const INTRO =
  "A closer look at what we do, who we do it for and the categories we have spent years working in. We are a [[digital marketing agency in Delhi]] serving brands across [[Delhi NCR]] and every major Indian metro.";

const CARDS = [
  {
    title: "Digital Marketing Company",
    text: "Choosing a **Digital Marketing Company** usually means choosing who to blame when the numbers slip, because search sits with one vendor and ads with another. Unnity removes that problem by running the entire stack ourselves, so **SEO**, [[performance marketing]], [[social media]], content and **web development** answer to a single strategy and a single scorecard. We start by finding where your funnel actually leaks, then fix the biggest gap first. Our clients get a [[digital marketing company in Delhi]] that reports on qualified leads and revenue rather than impressions. Book a free audit and we will show you exactly where it is going.",
  },
  {
    title: "SEO Services Company in Delhi",
    text: "Search now happens in three places at once, and most agencies still optimise for one of them. As an **SEO Services Company in Delhi**, Unnity builds visibility across Google rankings, featured snippets and the AI answers buyers trust before they ever click a link. That means **technical SEO**, **on page optimisation**, content depth and authority building working as one programme. Whether you need [[local SEO]] for map visibility, **ecommerce SEO** for category depth, **B2B SEO** for long sales cycles or [[multilingual SEO]] for global rollouts, the approach stays white hat. Request a free SEO audit and get a prioritised list of what to fix first.",
  },
  {
    title: "Social Media Marketing Agency in Delhi",
    text: "Most brands do not have a posting problem, they have a relevance problem, and no amount of scheduled content fixes creative that stopped working three months ago. Unnity works as a [[Social Media Marketing Agency in Delhi]] that treats social as a performance channel rather than a calendar to fill, combining **platform strategy**, **content production**, community management, [[influencer partnerships]] and **paid social** into one plan. We test formats across **Instagram**, **LinkedIn**, **Facebook** and **YouTube** so audience growth feeds directly into enquiries. Talk to our social team about a plan built for your category.",
  },
  {
    title: "Website Designing and Development Company in Delhi",
    text: "A website that looks impressive but loads slowly and buries the enquiry form is an expensive brochure, not a business asset. Unnity is a [[Website Designing and Development Company in Delhi]] where design, development, SEO and conversion specialists work on the same build, so your site launches search ready. We design in Figma and develop on **Next.js**, with **clean site architecture**, **schema markup** and **Core Web Vitals** baked in from the first wireframe. From [[corporate websites]] to [[ecommerce platforms]] and **mobile apps**, share your requirement and we will send back a proposal with clear scope, timeline and cost.",
  },
  {
    title: "Google Ads and Performance Marketing Agency",
    text: "Paid media rewards the teams that measure the right thing. As a **Google Ads Agency in Delhi**, Unnity structures accounts around intent, not around keywords alone, then ties every rupee to a lead, a call or a sale. Our work covers **search campaigns**, [[performance max]], **display and remarketing**, **Meta Ads** and conversion tracking that you can actually trust. We review search terms weekly, cut waste early and scale what works. If your cost per lead keeps creeping up, ask for a free account review and we will show you where the budget is leaking.",
  },
  {
    title: "Branding and Creative Agency in Delhi",
    text: "Good creative is the part of marketing that nobody can automate away. Unnity is a [[Branding and Creative Agency in Delhi]] that builds **brand identity**, **logo design**, **ad creatives** and **UI/UX design** with a clear job in mind: make the right buyer stop, understand and act. We run **brand consultation** sessions before any design begins, so the visuals follow the positioning instead of guessing at it. Whether you are launching a new brand or refreshing an old one, talk to our creative team about a direction that fits your category and your budget.",
  },
];

const FONT =
  "'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

/* Turns **bold** and [[underlined]] markers into elements */
function Rich({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#2A1650]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("[[")) {
      return (
        <span
          key={i}
          className="font-semibold text-[#2A1650] underline decoration-[#2A1650]/35 decoration-[1.5px] underline-offset-[5px]"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function SeoContent() {
  return (
    <section
      style={{ fontFamily: FONT, backgroundColor: "#F8F8F6" }}
      className="px-5 pb-14 sm:px-8 md:pb-20"
    >
      <div className="mx-auto max-w-[1280px] border-t border-[#E3DFEA] pt-14 md:pt-20">
        <header className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h2 className="text-[clamp(30px,3.2vw,46px)] font-normal leading-[1.1] tracking-[-0.02em] text-[#2A1650]">
            {HEADING}
          </h2>
          <p className="mt-3 text-[14px] leading-[1.75] text-[#6F677D]">
            <Rich text={INTRO} />
          </p>
        </header>

        <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
          {CARDS.map((c) => (
            <article
              key={c.title}
              className="group rounded-xs border border-[#E8E5EC] bg-white p-6 shadow-[0_1px_2px_rgba(42,22,80,0.04),0_10px_28px_-14px_rgba(42,22,80,0.12)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#2A1650]/25 hover:shadow-[0_1px_2px_rgba(42,22,80,0.05),0_18px_36px_-16px_rgba(42,22,80,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-7"
            >
              <span
                aria-hidden="true"
                className="block h-0.75 w-7 bg-[#2A1650] transition-[width] duration-500 ease-out group-hover:w-12 motion-reduce:transition-none"
              />
              <h3 className="mt-4 border-b border-[#EFECF4] pb-3 text-[16px] transition-colors duration-300 group-hover:border-[#2A1650]/20 font-semibold leading-snug text-[#2A1650]">
                {c.title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.75] text-[#4F4860]">
                <Rich text={c.text} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

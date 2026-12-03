// Solutions are packaged outcomes (what the client gets); services are capabilities (what Rhevez does).
// Everything here is DRAFT copy for the team to approve. Prices are left out on purpose:
// add `from: { inr: "...", usd: "..." }` to a tier and its "from" price appears on the pages.
// Pages stay noindex and out of the sitemap until `SOLUTIONS_APPROVED` is true.
export const SOLUTIONS_APPROVED = false;

export interface Tier {
  name: string;
  summary: string;
  includes: string[];
  /** Leave unset until the team approves a price; the page then shows "Get a quote". */
  from?: { inr: string; usd: string };
  popular?: boolean;
}

export interface Solution {
  slug: string;
  title: string;
  tagline: string;
  /** One sentence for cards and search results */
  summary: string;
  forWho: string;
  /** Existing services this solution draws on */
  services: string[];
  /** Fill in once the team confirms a real timeline for the package */
  timeline?: string;
  tiers: Tier[];
}

export const solutions: Solution[] = [
  {
    slug: "mvp-web-app",
    title: "MVP & Web App Build",
    tagline: "From idea to a launched first version.",
    summary: "Turn a product idea into a working web or mobile app you can put in front of real users.",
    forWho: "Founders and teams with a product idea and no engineering team.",
    services: ["Web & Mobile", "Product Engineering"],
    tiers: [
      {
        name: "Prototype",
        summary: "A clear plan and something you can click through.",
        includes: ["Scoping workshop and feature list", "User flows and screen designs", "Clickable prototype", "Technical plan and estimate"],
      },
      {
        name: "MVP",
        summary: "A working first release in production.",
        popular: true,
        includes: ["Everything in Prototype", "Web or mobile app with the core features", "Sign-in and database", "Deployment to production", "Handover documentation"],
      },
      {
        name: "Full product",
        summary: "Build past the first release with a dedicated team.",
        includes: ["A roadmap beyond the MVP", "Integrations and AI features", "Dedicated engineers and designer", "Ongoing support"],
      },
    ],
  },
  {
    slug: "business-website",
    title: "Business Website Launch",
    tagline: "A fast, designed website that wins enquiries.",
    summary: "A modern website for your business, designed for mobile and built to turn visitors into enquiries.",
    forWho: "Businesses that need a credible website, new or replacing an old one.",
    services: ["Web & Mobile", "Graphic Design"],
    tiers: [
      {
        name: "Landing page",
        summary: "One focused page for one offer.",
        includes: ["Custom design for mobile and desktop", "Contact form with email alerts", "Analytics set up", "Hosting and launch"],
      },
      {
        name: "Business website",
        summary: "A complete multi-page site.",
        popular: true,
        includes: ["Everything in Landing page", "Several pages: home, services, about, contact", "Brand-aligned design", "On-page search basics", "Speed and accessibility checks"],
      },
      {
        name: "Web platform",
        summary: "A site with custom features.",
        includes: ["Online store, booking or customer portal", "Custom integrations", "Admin tools for your team", "Ongoing support"],
      },
    ],
  },
  {
    slug: "ai-assistant",
    title: "AI Assistant & Automation",
    tagline: "Hand repetitive work to software.",
    summary: "An AI assistant or automated workflow that takes a repetitive task off your team.",
    forWho: "Teams buried in repetitive questions, data entry or manual follow-ups.",
    services: ["AI & Automation"],
    tiers: [
      {
        name: "Assistant pilot",
        summary: "One focused use case, working end to end.",
        includes: ["Use-case workshop", "Assistant built on your own content", "Added to your website or app", "Testing and handover"],
      },
      {
        name: "Workflow automation",
        summary: "Connect the tools you already use.",
        popular: true,
        includes: ["Everything in Assistant pilot", "Automation across your existing tools", "Approval steps where a person should decide", "Monitoring and error alerts"],
      },
      {
        name: "AI system",
        summary: "A custom AI product or deeper integration.",
        includes: ["Custom models or pipelines", "Integration with internal systems", "Security and access review", "Ongoing support"],
      },
    ],
  },
  {
    slug: "brand-identity",
    title: "Brand Identity Pack",
    tagline: "A brand that looks as good as the product.",
    summary: "A logo and brand system, ready to use across your website, social media and launch materials.",
    forWho: "New and growing businesses that need a consistent, professional look.",
    services: ["Graphic Design", "Motion Graphics"],
    tiers: [
      {
        name: "Logo & basics",
        summary: "The core marks and a simple palette.",
        includes: ["Logo concepts and one refined direction", "Colours and typography", "Logo files for web and print"],
      },
      {
        name: "Brand kit",
        summary: "Everything to stay consistent.",
        popular: true,
        includes: ["Everything in Logo & basics", "Brand guidelines", "Social media templates", "Business stationery"],
      },
      {
        name: "Launch campaign",
        summary: "A brand plus the visuals to announce it.",
        includes: ["Everything in Brand kit", "Launch graphics and short motion pieces", "Website visuals", "Ongoing design support"],
      },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);

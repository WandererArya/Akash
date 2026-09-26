// Global site structure. Route names follow the supplied Sitemap document.

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://axonvortex.com";

export const tagline = {
  parts: [
    { text: "Build Smarter.", tone: "blue" },
    { text: "Market Better.", tone: "white" },
    { text: "Grow Faster.", tone: "amber" },
  ],
  short: "Smarter. Better. Faster.",
} as const;

export type NavLink = { label: string; href: string };
export type SolutionNav = NavLink & { children: NavLink[] };

// "Final Service Architecture" — only these have their own detail pages.
export const solutionsNav: SolutionNav[] = [
  {
    label: "Digital Marketing",
    href: "/solutions/digital-marketing",
    children: [
      { label: "Social Media Marketing", href: "/solutions/digital-marketing/social-media-marketing" },
      { label: "Meta Ads", href: "/solutions/digital-marketing/meta-ads" },
      { label: "Google Ads", href: "/solutions/digital-marketing/google-ads" },
      { label: "SEO", href: "/solutions/digital-marketing/seo" },
    ],
  },
  {
    label: "AI & Automation",
    href: "/solutions/ai-automation",
    children: [
      { label: "AI Chatbots", href: "/solutions/ai-automation/ai-chatbots" },
      { label: "AI Agents", href: "/solutions/ai-automation/ai-agents" },
      { label: "Workflow & Business Automation", href: "/solutions/ai-automation/workflow-automation" },
      { label: "Voice AI", href: "/solutions/ai-automation/voice-ai" },
    ],
  },
  {
    label: "Websites & E-Commerce",
    href: "/solutions/websites-ecommerce",
    children: [
      { label: "Website Development", href: "/solutions/websites-ecommerce/website-development" },
      { label: "E-Commerce Development", href: "/solutions/websites-ecommerce/ecommerce-development" },
      { label: "Shopify", href: "/solutions/websites-ecommerce/shopify" },
    ],
  },
  {
    label: "Lead Generation",
    href: "/solutions/lead-generation",
    children: [{ label: "Lead Generation", href: "/solutions/lead-generation/lead-system" }],
  },
  {
    label: "Technology & Digital Transformation",
    href: "/solutions/digital-transformation",
    children: [{ label: "Digital Transformation Strategy", href: "/solutions/digital-transformation" }],
  },
];

export const mainNav: NavLink[] = [
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Growth Audit", href: "/growth-audit" },
  { label: "Insights", href: "/insights" },
];

export const contactHref = "/contact";
export const auditHref = "/growth-audit";

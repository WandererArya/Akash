// 08 — Individual service pages. Copy is verbatim from 08_Individual_Service_Pages.docx.
// List items written "Name — description" in the source are kept as a single string
// and only split visually at render time.

import type { Hub } from "./hubs";

export type Block =
  | { type: "text"; title: string; body: string }
  | { type: "list"; title: string; lead?: string; items: string[] }
  | { type: "chain"; title: string; steps: string[] };

export type Detail = {
  slug: string;
  hub: Hub["key"];
  label: string;
  title: string;
  intro: string[];
  cta: { label: string; href: string };
  blocks: Block[];
  closingCta?: { label: string; href: string };
};

const contact = "/contact";

export const details: Detail[] = [
  {
    slug: "social-media-marketing",
    hub: "digital-marketing",
    label: "Social Media Marketing",
    title: "Your Social Media Should Do More Than Look Active.",
    intro: [
      "Build attention, trust and meaningful business opportunities with a social media strategy built around your goals.",
      "AxonVortex combines strategy, content, creativity and data to turn social media from a posting activity into a structured growth channel.",
    ],
    cta: { label: "Build My Social Media Strategy", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "You may be posting regularly but seeing little meaningful business impact. You may have followers but very few enquiries. Social media needs a purpose — your content should help people discover, understand, trust, engage and act." },
      {
        type: "list",
        title: "What We Do",
        items: [
          "Social Media Strategy — define audience, positioning, content pillars and objectives",
          "Content Planning — build content around education, authority, business problems and conversion",
          "Content Creation — platform-appropriate posts, reels, carousels and stories",
          "Community Management — maintain meaningful interactions with the audience",
          "Platform Strategy — adapt content and distribution per platform instead of duplicating everywhere",
          "Performance Analysis — study what's driving attention and business interest, then improve the next cycle",
        ],
      },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "New businesses building awareness",
          "Small businesses trying to establish an online presence",
          "Businesses with inconsistent content",
          "Businesses struggling to turn social attention into enquiries",
          "Brands that need a clearer content strategy",
        ],
      },
    ],
  },
  {
    slug: "meta-ads",
    hub: "digital-marketing",
    label: "Meta Ads",
    title: "Stop Paying for Attention That Doesn't Move Your Business Forward.",
    intro: ["Create targeted Meta campaigns designed around the audience, offer and business outcome that matter."],
    cta: { label: "Plan My Meta Campaign", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "Running ads is easy. Building the right campaign is not. Common problems include unclear objectives, weak offers, poor targeting, and creative that doesn't connect. The system needs to work together:" },
      { type: "chain", title: "", steps: ["Audience", "Offer", "Creative", "Campaign", "Landing Page", "Conversion", "Measurement"] },
      {
        type: "list",
        title: "What We Do",
        items: [
          "Campaign Strategy — define objectives, audiences, offers and structure",
          "Audience Research — identify relevant segments and customer intent",
          "Creative Direction — develop concepts and messaging designed to earn attention",
          "Campaign Setup — structure campaigns around the chosen business objective",
          "Conversion Tracking — build the measurement foundation to understand performance",
          "Optimization — improve targeting, creative, budget and structure over time",
        ],
      },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "Businesses looking to reach new audiences",
          "Businesses launching offers or campaigns",
          "Businesses already advertising but struggling with performance",
          "Businesses looking to connect advertising with lead generation",
        ],
      },
    ],
  },
  {
    slug: "google-ads",
    hub: "digital-marketing",
    label: "Google Ads",
    title: "Be Visible When Customers Are Already Looking.",
    intro: ["Reach relevant searchers with Google Ads campaigns built around intent, business objectives and conversion."],
    cta: { label: "Plan My Google Ads Strategy", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "A campaign can receive clicks without producing meaningful results. The important questions: are we targeting the right searches, is the offer relevant, does the ad match intent, does the landing page continue the message, and are conversions being measured?" },
      {
        type: "list",
        title: "What We Do",
        items: [
          "Search Strategy — identify relevant search opportunities and intent",
          "Campaign Structure — organize around products, services or objectives",
          "Keyword Strategy — build targeting around relevant demand",
          "Ad Messaging — align with searcher intent and the offer",
          "Conversion Tracking — establish measurement of meaningful actions",
          "Optimization — review data and improve performance over time",
        ],
      },
      { type: "chain", title: "The Customer Journey", steps: ["Search", "Relevant Ad", "Landing Page", "Action", "Lead / Conversion", "Measurement", "Optimization"] },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "Service and local businesses",
          "Businesses with clear customer search demand",
          "Businesses launching specific offers",
          "Businesses wanting to capture high-intent traffic",
        ],
      },
    ],
  },
  {
    slug: "seo",
    hub: "digital-marketing",
    label: "SEO",
    title: "Don't Just Build a Website. Build Search Visibility.",
    intro: ["Create a stronger organic presence around the searches your customers actually care about."],
    cta: { label: "Improve My Search Visibility", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "You may have a strong product, a professional website and useful information — but if search engines and customers can't easily discover or understand your business, organic growth becomes difficult." },
      {
        type: "list",
        title: "What We Do",
        items: [
          "Technical SEO — improve the technical foundation supporting visibility",
          "On-Page SEO — optimize key pages around relevance and intent",
          "Keyword & Search Intent Research — understand what customers actually search for",
          "Content Strategy — develop content around relevant questions and opportunities",
          "Local SEO — improve visibility for relevant local searches where applicable",
          "Performance Monitoring — track visibility and identify areas to improve",
        ],
      },
      { type: "text", title: "Our SEO Philosophy", body: "We optimize for search intent, relevance, experience and business value — not traffic for its own sake." },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "Businesses with low organic visibility",
          "Local businesses",
          "Businesses launching new websites",
          "Businesses with outdated SEO foundations",
          "Businesses wanting a long-term organic acquisition channel",
        ],
      },
    ],
  },
  {
    slug: "ai-chatbots",
    hub: "ai-automation",
    label: "AI Chatbots",
    title: "Give Customers Answers Without Making Them Wait.",
    intro: ["Build AI-powered conversations that help visitors find information, ask questions and take the next step."],
    cta: { label: "Explore an AI Chatbot", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "Common questions consume valuable team time. Potential customers may leave when they can't find information, and leads may arrive outside working hours." },
      {
        type: "list",
        title: "What an AI Chatbot Can Help With",
        items: [
          "Answer common questions with fast, approved responses",
          "Guide visitors to relevant products, services or information",
          "Qualify leads before passing an opportunity to your team",
          "Capture enquiries and move visitors from conversation to action",
        ],
      },
      { type: "chain", title: "Our Approach", steps: ["Business Knowledge", "Conversation Design", "AI Configuration", "Integration", "Testing", "Continuous Improvement"] },
      { type: "text", title: "Important", body: "AI should not replace every human interaction. The objective is to automate useful conversations while making it easy to involve a person when needed." },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "Businesses with frequent customer questions",
          "Service businesses",
          "Businesses receiving website enquiries",
          "Businesses wanting faster responses",
        ],
      },
    ],
  },
  {
    slug: "ai-agents",
    hub: "ai-automation",
    label: "AI Agents",
    title: "Move From AI Answers to AI Action.",
    intro: ["Build AI agents designed to perform specific business tasks and workflows."],
    cta: { label: "Explore AI Agents", href: contact },
    blocks: [
      { type: "text", title: "What Is an AI Agent?", body: "A chatbot primarily responds to conversations. An AI agent can be designed to understand a task, access relevant information, make decisions within defined boundaries, perform actions and report the outcome. Exact capability depends on the process, tools and controls involved." },
      {
        type: "list",
        title: "Potential Use Cases",
        items: [
          "Sales assistance — lead research, qualification or information retrieval",
          "Customer support — managing defined support workflows",
          "Research — gathering and organizing information against a defined process",
          "Internal operations — assisting with repetitive internal tasks",
          "Knowledge retrieval — helping teams find relevant information faster",
        ],
      },
      { type: "chain", title: "Our Approach", steps: ["Identify", "Define", "Connect", "Test", "Deploy", "Monitor"] },
      { type: "text", title: "Practical AI, Not AI Hype", body: "Not every business needs an AI agent. We recommend them where the workflow actually benefits." },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "Businesses with repetitive knowledge workflows",
          "Teams managing large amounts of information",
          "Businesses exploring AI-powered operations",
        ],
      },
    ],
  },
  {
    slug: "workflow-automation",
    hub: "ai-automation",
    label: "Workflow & Business Automation",
    title: "Automate the Work. Keep Humans in Control.",
    intro: ["Connect AI, business tools and workflows to reduce repetitive work and improve how your business operates."],
    cta: { label: "Find My Automation Opportunities", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "Moving information between systems, sending routine emails, updating records, routing leads and scheduling follow-ups each seem small on their own — together, they create real operational friction." },
      {
        type: "list",
        title: "What We Can Automate",
        items: [
          "Lead workflows — capture, route and notify teams about new opportunities",
          "Customer workflows — trigger relevant responses and follow-up actions",
          "Business process workflows — automate routine updates across the systems you already use",
          "Internal workflows — connect systems and reduce repetitive administration",
          "AI-powered workflows — use AI where interpretation, classification or generation adds value",
        ],
      },
      { type: "chain", title: "Our Process", steps: ["Map the workflow", "Find repetitive steps", "Identify automation opportunities", "Design the system", "Build integrations", "Test", "Monitor & improve"] },
      { type: "text", title: "The Goal", body: "Automation isn't about removing humans. It's about giving people more time for work that requires judgment, creativity, relationships and strategy." },
    ],
    closingCta: { label: "Find the Processes Your Business Should Stop Doing Manually", href: contact },
  },
  {
    slug: "voice-ai",
    hub: "ai-automation",
    label: "Voice AI",
    title: "Make Business Conversations More Intelligent.",
    intro: ["Use AI-powered voice experiences to support defined customer and business workflows."],
    cta: { label: "Explore Voice AI", href: contact },
    blocks: [
      {
        type: "list",
        title: "Potential Use Cases",
        items: [
          "Appointment handling — support booking and scheduling workflows",
          "Lead qualification — ask predefined questions and collect relevant information",
          "Customer assistance — handle suitable first-level conversations",
          "Information collection — capture structured information through conversation",
        ],
      },
      { type: "text", title: "Voice AI Should Have a Purpose", body: "A voice system should not simply sound impressive. It needs a defined task, a clear workflow, appropriate information, defined boundaries, and a human escalation path where needed." },
      { type: "chain", title: "Our Approach", steps: ["Define the Use Case", "Design the Conversation", "Connect the Workflow", "Test", "Improve"] },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "Businesses handling appointment workflows",
          "Businesses receiving repetitive enquiries",
          "Businesses exploring voice-based customer experiences",
        ],
      },
    ],
  },
  {
    slug: "website-development",
    hub: "websites-ecommerce",
    label: "Website Development",
    title: "Build a Website That Works as Part of Your Growth System.",
    intro: ["Create a digital experience that communicates your value, builds trust and helps visitors take action."],
    cta: { label: "Build My Website", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "Many websites don't clearly explain the offer, look outdated, are difficult to navigate, don't work well on mobile, or make it hard to enquire." },
      {
        type: "list",
        title: "What We Build",
        items: [
          "Business Websites — professional digital foundations",
          "Conversion-Focused Pages — designed around specific customer actions",
          "Service Websites — clear structures that help visitors understand and evaluate services",
          "Landing Pages — focused experiences for campaigns and offers",
          "Integrated Experiences — connect the website with forms, lead capture and automation",
        ],
      },
      { type: "chain", title: "Our Process", steps: ["Discover", "Plan", "Structure", "Design", "Develop", "Test", "Launch", "Improve"] },
      {
        type: "list",
        title: "A Strong Website Should",
        items: [
          "Explain what you do",
          "Differentiate why someone should choose you",
          "Build trust",
          "Create a clear next action",
          "Connect into the broader growth system",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-development",
    hub: "websites-ecommerce",
    label: "E-Commerce Development",
    title: "Turn Your Online Store Into a Better Buying Experience.",
    intro: ["Build an e-commerce experience that makes it easier for customers to discover, evaluate and purchase your products."],
    cta: { label: "Build My E-Commerce Store", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "Selling online is more than uploading products — an effective store needs to help customers discover, evaluate, trust, purchase and return." },
      {
        type: "list",
        title: "What We Help With",
        items: [
          "Store Strategy — define structure and customer journey",
          "Product Experience — clearer product presentation and information",
          "Store Design — professional, intuitive shopping experience",
          "Conversion — reduce friction between discovery and purchase",
          "Integrations — connect relevant tools and systems",
          "Optimization — use performance data to find improvement opportunities",
        ],
      },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "Businesses moving into e-commerce",
          "Existing stores needing improvement",
          "Product businesses building an online channel",
        ],
      },
    ],
  },
  {
    slug: "shopify",
    hub: "websites-ecommerce",
    label: "Shopify Development",
    title: "Build a Shopify Store Around Your Business.",
    intro: ["Create, customize and optimize a Shopify store designed around your products, customers and growth goals."],
    cta: { label: "Build My Shopify Store", href: contact },
    blocks: [
      {
        type: "list",
        title: "What We Help With",
        items: [
          "Shopify store setup and core structure",
          "Store customization to your brand and requirements",
          "Product setup and organization",
          "Conversion experience — navigation, discovery and customer actions",
          "Integrations with relevant apps and workflows",
          "Optimization for store performance and usability",
        ],
      },
      { type: "text", title: "Shopify Is the Platform. Your Strategy Still Comes First.", body: "A successful store needs positioning, product experience, customer journey, marketing and conversion — not just a platform." },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "New Shopify businesses",
          "Businesses moving from offline to online",
          "Existing Shopify stores needing improvement",
        ],
      },
    ],
  },
  {
    slug: "lead-system",
    hub: "lead-generation",
    label: "Lead Generation",
    title: "Build a Lead System, Not Just a Lead Campaign.",
    intro: ["Create a connected journey that turns relevant attention into enquiries and gives your team a better path to conversion."],
    cta: { label: "Build My Lead System", href: contact },
    blocks: [
      { type: "text", title: "The Problem", body: "A business may have traffic without enquiries, enquiries without follow-up, or leads without qualification. Lead generation needs to connect the entire journey." },
      {
        type: "list",
        title: "What We Build",
        items: [
          "Lead Strategy — identify audience, offer, channel and conversion objective",
          "Campaigns — acquisition campaigns around relevant audiences and offers",
          "Landing Pages — focused experiences designed around conversion",
          "Lead Capture — make it easy to submit relevant information",
          "CRM Integration — organize opportunities and customer information",
          "Follow-Up Automation — support timely, consistent follow-up",
        ],
      },
      { type: "chain", title: "The AxonVortex Lead System", steps: ["Attract", "Capture", "Qualify", "Manage", "Follow Up", "Convert", "Measure"] },
      {
        type: "list",
        title: "Who It's For",
        items: [
          "Service and B2B businesses",
          "Local businesses",
          "Businesses investing in digital advertising",
          "Businesses with inconsistent lead management",
        ],
      },
    ],
  },
];

export const detailsByHub = (hub: Hub["key"]) => details.filter((d) => d.hub === hub);

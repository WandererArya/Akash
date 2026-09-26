// 03–07 — Solution hub pages. Copy is verbatim from the matching .docx files.

export type Step = { title: string; body: string };
export type Service = { title: string; body: string; extra?: string };
export type Cta = { label: string; href: string };

export type Hub = {
  key: "digital-marketing" | "ai-automation" | "websites-ecommerce" | "lead-generation" | "digital-transformation";
  label: string;
  hero: { title: string; body: string[]; cta: Cta };
  problem: { label: string; title: string; body: string[]; list?: string[]; closing?: string; chain?: string[] };
  journey?: { title: string; steps: Step[] };
  services: { title: string; items: Service[]; note?: string };
  approach?: { title: string; steps: Step[]; flow: "track" | "conveyor" };
  feature?: { label: string; title: string; body: string[]; list?: string[] };
  who: { title: string; lead?: string; list: string[] };
  closing: { title: string; subtitle?: string; cta: Cta };
};

export const hubs: Record<Hub["key"], Hub> = {
  "digital-marketing": {
    key: "digital-marketing",
    label: "Digital Marketing",
    hero: {
      title: "Get Seen. Get Remembered. Get Chosen.",
      body: [
        "Digital marketing should do more than keep your business active online. It should help the right people discover you, understand your value and take the next step.",
        "AxonVortex combines strategy, content, advertising and search to create marketing systems built around business goals.",
      ],
      cta: { label: "Build My Marketing Strategy", href: "/contact" },
    },
    problem: {
      label: "The Problem",
      title: "Marketing Activity Doesn't Always Mean Marketing Progress.",
      body: [
        "You may be posting consistently but getting little business from it. You may be spending on ads without knowing what's working. You may have a website but very little organic visibility. Or your marketing channels may be operating independently.",
        "We help connect the pieces:",
      ],
      chain: ["Strategy", "Content", "Distribution", "Traffic", "Conversion", "Measurement"],
    },
    services: {
      title: "Our Digital Marketing Services",
      items: [
        { title: "Social Media Marketing", body: "Build a stronger social presence with content designed around your audience, brand and business objectives.", extra: "Includes: social strategy, content planning, content creation, platform management, community engagement, performance analysis." },
        { title: "Content Marketing", body: "Create useful content that earns attention, builds trust and supports the customer journey.", extra: "Includes: educational content, brand content, thought leadership, campaign content, conversion content, content strategy." },
        { title: "Meta Ads", body: "Reach relevant audiences across Facebook and Instagram with campaigns built around clear objectives.", extra: "Includes: campaign strategy, audience research, creative direction, campaign setup, conversion tracking, performance optimization." },
        { title: "Google Ads", body: "Capture demand when potential customers are actively searching for products, services or solutions.", extra: "Includes: search campaigns, campaign structure, keyword strategy, ad copy, conversion tracking, optimization." },
        { title: "SEO", body: "Build sustainable search visibility by improving your website, content and relevance around the searches that matter to your business.", extra: "Includes: technical SEO, on-page SEO, local SEO, content strategy, search intent, performance monitoring." },
      ],
    },
    approach: {
      title: "Our Approach",
      flow: "track",
      steps: [
        { title: "Understand", body: "Business goals, audience and current performance." },
        { title: "Position", body: "Clarify what makes your business relevant to the right audience." },
        { title: "Create", body: "Build content and campaigns designed around the customer journey." },
        { title: "Distribute", body: "Use the right combination of organic and paid channels." },
        { title: "Measure", body: "Track the metrics that actually reflect business impact, not just activity." },
        { title: "Improve", body: "Use what we learn to make the next campaign better." },
      ],
    },
    who: {
      title: "Who This Is For",
      lead: "Digital Marketing is a strong fit for businesses that:",
      list: [
        "Need stronger visibility",
        "Want to build an audience",
        "Need qualified traffic",
        "Want better campaign structure",
        "Are ready to make marketing more strategic",
      ],
    },
    closing: { title: "Ready to Turn Marketing Into a Growth System?", cta: { label: "Build My Marketing Strategy", href: "/contact" } },
  },

  "ai-automation": {
    key: "ai-automation",
    label: "AI & Automation",
    hero: {
      title: "AI That Works for Your Business.",
      body: [
        "AI shouldn't be about chasing the latest tool. It should be about solving real business problems.",
        "AxonVortex helps businesses identify practical opportunities to use AI and automation to save time, improve customer experience and create smarter workflows.",
      ],
      cta: { label: "Find My AI Opportunities", href: "/contact" },
    },
    problem: {
      label: "The Problem",
      title: "Your Team Shouldn't Spend Valuable Time Doing Work Machines Can Handle.",
      body: [
        "Businesses often spend hours on repetitive customer questions, manual lead responses, appointment scheduling, data entry, follow-up, internal workflows and repetitive administrative tasks.",
      ],
      closing: "The opportunity isn't to automate everything. It's to automate the right things.",
    },
    services: {
      title: "Our AI & Automation Services",
      items: [
        { title: "AI Chatbots", body: "Create conversational experiences that help visitors get answers, discover relevant information and take the next step." },
        { title: "AI Customer Support", body: "Support customers with faster, more consistent responses while reducing repetitive workload." },
        { title: "AI Appointment Booking", body: "Help potential customers move from conversation to scheduled appointment with automated booking workflows." },
        { title: "Voice AI", body: "Create AI-powered voice experiences for specific customer and business workflows." },
        { title: "AI Agents", body: "Build intelligent systems designed to perform specific business tasks with greater autonomy.", extra: "Potential use cases include: sales assistance, customer support, research, internal workflows, lead qualification, information retrieval." },
        { title: "Workflow & Business Automation", body: "Connect repetitive business processes — across marketing, sales, operations or customer management — and reduce unnecessary manual work.", extra: "Potential workflows include: lead routing, notifications, data synchronization between systems, email workflows, internal approvals and reporting, customer record updates." },
      ],
    },
    approach: {
      title: "Our AI Approach",
      flow: "conveyor",
      steps: [
        { title: "Find the Problem", body: "What is slowing the business down?" },
        { title: "Identify the Opportunity", body: "Where can AI or automation create real value?" },
        { title: "Design the Workflow", body: "What should happen, when and why?" },
        { title: "Build", body: "Implement the appropriate AI or automation system." },
        { title: "Test", body: "Check accuracy, usability and business impact before it touches real customers." },
        { title: "Improve", body: "Continuously refine the system based on real usage." },
      ],
    },
    feature: {
      label: "Practical AI",
      title: "AI Is the Tool. Business Value Is the Goal.",
      body: [
        "We don't recommend AI because it sounds impressive. We look for opportunities where it can help businesses save time, respond faster, work more efficiently, scale without adding unnecessary manual workload, and create better customer experiences.",
      ],
    },
    who: {
      title: "Who This Is For",
      lead: "AI & Automation is a strong fit for businesses that:",
      list: [
        "Have repetitive workflows",
        "Handle large volumes of customer questions",
        "Want faster lead response",
        "Need appointment automation",
        "Want to explore AI but don't know where to start",
        "Are looking to modernize business processes",
      ],
    },
    closing: {
      title: "Don't Ask “Where Can We Add AI?”",
      subtitle: "Ask “Where Can AI Create Real Value?”",
      cta: { label: "Find My AI Opportunities", href: "/contact" },
    },
  },

  "websites-ecommerce": {
    key: "websites-ecommerce",
    label: "Websites & E-Commerce",
    hero: {
      title: "Your Website Should Do More Than Exist.",
      body: [
        "Your website is not just an online brochure. It should help people understand your business, trust your offer and take action.",
        "AxonVortex creates digital experiences designed around your business goals and customer journey.",
      ],
      cta: { label: "Build My Digital Presence", href: "/contact" },
    },
    problem: {
      label: "The Problem",
      title: "A Website Can Look Good and Still Fail to Grow a Business.",
      body: ["Common problems include:"],
      list: [
        "Outdated design",
        "Confusing messaging",
        "Poor mobile experience",
        "Slow or difficult navigation",
        "Weak calls to action",
        "Poor lead capture",
        "Low conversion",
        "Disconnected marketing",
      ],
      closing: "We build with the business objective in mind.",
    },
    services: {
      title: "Our Services",
      items: [
        { title: "Business Websites", body: "Professional websites designed around your brand, audience and business objectives." },
        { title: "Landing Pages", body: "Focused pages designed around a specific campaign, offer or conversion objective." },
        { title: "E-Commerce", body: "Build online shopping experiences designed to make discovering, evaluating and purchasing products easier." },
        { title: "Shopify", body: "Build, customize and optimize Shopify stores for businesses ready to sell online or improve their existing store." },
      ],
    },
    approach: {
      title: "Our Website Approach",
      flow: "track",
      steps: [
        { title: "Strategy", body: "Understand the business and customer." },
        { title: "Structure", body: "Create the right information architecture." },
        { title: "Content", body: "Communicate the value clearly." },
        { title: "Experience", body: "Design intuitive and responsive user journeys." },
        { title: "Conversion", body: "Create clear next steps." },
        { title: "Integration", body: "Connect relevant marketing, lead-capture and automation systems." },
        { title: "Optimization", body: "Improve the experience based on real data." },
      ],
    },
    feature: {
      label: "Purpose",
      title: "A Website Should Help Your Business",
      body: [],
      list: [
        "Explain what you do",
        "Build credibility",
        "Attract the right audience",
        "Capture opportunities",
        "Support sales",
        "Create a better customer experience",
      ],
    },
    who: {
      title: "Who This Is For",
      list: [
        "New businesses building their digital foundation",
        "Businesses with outdated websites",
        "Offline businesses moving online",
        "Service businesses needing better lead generation",
        "Businesses starting e-commerce",
        "Existing businesses looking to improve conversion",
      ],
    },
    closing: { title: "Build a Digital Presence That Works for Your Business", cta: { label: "Build My Digital Presence", href: "/contact" } },
  },

  "lead-generation": {
    key: "lead-generation",
    label: "Lead Generation",
    hero: {
      title: "Turn Attention Into Opportunity.",
      body: [
        "Traffic is not the same as leads. Leads are not the same as customers. A strong lead-generation system connects every stage between them.",
        "AxonVortex helps businesses build that system.",
      ],
      cta: { label: "Build My Lead System", href: "/contact" },
    },
    journey: {
      title: "The Lead Journey",
      steps: [
        { title: "Audience", body: "Find the right people." },
        { title: "Offer", body: "Give them a reason to act." },
        { title: "Content / Ads", body: "Create attention and demand." },
        { title: "Landing Page", body: "Communicate the value." },
        { title: "Lead Capture", body: "Make it easy to enquire." },
        { title: "CRM", body: "Organize and manage the opportunity." },
        { title: "Follow-Up", body: "Keep the conversation moving." },
        { title: "Conversion", body: "Turn opportunity into business." },
      ],
    },
    services: {
      title: "Our Lead Generation Services",
      items: [
        { title: "Lead Funnels", body: "Design the journey from first interaction to enquiry." },
        { title: "Lead Campaigns", body: "Create campaigns around specific audiences, offers and business objectives." },
        { title: "Landing Pages", body: "Build focused experiences designed to generate action." },
        { title: "CRM Integration", body: "Connect lead sources with systems that help organize and manage opportunities." },
        { title: "Automated Follow-ups", body: "Create workflows that help ensure potential customers don't disappear after the first interaction." },
      ],
    },
    problem: {
      label: "The Problem We Solve",
      title: "More Leads Aren't Always the Answer.",
      body: [
        "If your offer is unclear, more traffic won't fix it. If your landing page doesn't convert, more advertising won't fix it. If your sales team doesn't follow up, more leads may simply create more waste.",
        "That's why we look at the entire system:",
      ],
      chain: ["Attract", "Capture", "Manage", "Follow Up", "Convert", "Improve"],
    },
    who: {
      title: "Who This Is For",
      list: [
        "Businesses that need more enquiries",
        "Businesses getting traffic but few leads",
        "Businesses generating leads but struggling to convert them",
        "Businesses losing leads through slow follow-up",
        "Businesses using multiple disconnected lead sources",
        "Businesses looking for a more structured acquisition system",
      ],
    },
    closing: { title: "Stop Losing Opportunities Between Click and Customer", cta: { label: "Build My Lead System", href: "/contact" } },
  },

  "digital-transformation": {
    key: "digital-transformation",
    label: "Technology & Digital Transformation",
    hero: {
      title: "Build for What's Next.",
      body: [
        "As businesses grow, disconnected processes and outdated systems can quietly become a barrier to growth.",
        "AxonVortex helps businesses take a clear-eyed look at how they currently operate and build a practical roadmap for modernizing processes and technology decisions.",
      ],
      cta: { label: "Explore Digital Transformation", href: "/contact" },
    },
    problem: {
      label: "The Problem",
      title: "Growth Can Create Complexity.",
      body: [
        "You may have multiple disconnected tools, manual processes, repetitive administrative work, poor visibility into operations, or systems that no longer fit the way the business actually runs.",
      ],
      closing: "Technology should reduce complexity — not create more of it.",
    },
    services: {
      title: "Our Service",
      items: [
        {
          title: "Digital Transformation Strategy",
          body: "We help you understand how the business currently operates, where the biggest bottlenecks are, and what a more connected, efficient way of working would actually look like. The output is a prioritized, practical roadmap — not a sales pitch for a specific platform.",
        },
      ],
      note: "Where the roadmap identifies automation, AI, or workflow opportunities, those get built through our AI & Automation service.",
    },
    approach: {
      title: "Our Approach",
      flow: "track",
      steps: [
        { title: "Understand", body: "How does the business currently operate?" },
        { title: "Map", body: "Where are the bottlenecks, gaps and disconnected processes?" },
        { title: "Prioritize", body: "Which improvements can create the most value?" },
        { title: "Design", body: "What should the future workflow look like?" },
        { title: "Recommend", body: "A clear, sequenced roadmap for what to change first, and why." },
      ],
    },
    feature: {
      label: "Technology With Purpose",
      title: "The Goal Isn't More Software. The Goal Is a Business That Works Better.",
      body: [
        "A clearer roadmap can help businesses reduce manual work, improve visibility, connect information, and prepare for their next stage of growth.",
      ],
    },
    who: {
      title: "Who This Is For",
      list: [
        "Growing businesses with disconnected processes",
        "Businesses relying heavily on manual work",
        "Businesses unsure what to prioritize as they modernize",
        "Businesses looking for a clear roadmap before committing budget to new systems",
      ],
    },
    closing: { title: "Build a Smarter Digital Foundation", cta: { label: "Explore Digital Transformation", href: "/contact" } },
  },
};

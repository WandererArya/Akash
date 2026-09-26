// 02 — SOLUTIONS. Copy is verbatim from 02_Solutions.docx.

export const solutionsPage = {
  hero: {
    title: "Digital Solutions Built Around Your Growth.",
    body: [
      "From marketing and websites to AI, automation and business technology, AxonVortex connects the right solutions around your business goals. We don't sell disconnected digital services — we build connected growth systems.",
    ],
  },
  system: {
    title: "The AxonVortex Growth System",
    body: "Your business may need marketing. Or a better website. Or more leads. Or automation. Or better technology. Often it needs several of these working together. AxonVortex brings the right capabilities together based on the problem you're trying to solve.",
    items: [
      {
        key: "digital-marketing",
        title: "Digital Marketing",
        tagline: "Get Seen. Get Remembered. Get Chosen.",
        body: "Build visibility, attract the right audience and create meaningful demand.",
        helpWith: ["Social Media Marketing", "Content Marketing", "Meta Ads", "Google Ads", "SEO"],
        bestFor: [
          "Need stronger online visibility",
          "Want to build an audience",
          "Need more qualified traffic",
          "Want to improve advertising performance",
          "Need a more structured content strategy",
        ],
        cta: { label: "Explore Digital Marketing", href: "/solutions/digital-marketing" },
      },
      {
        key: "ai-automation",
        title: "AI & Automation",
        tagline: "AI That Works for Your Business.",
        body: "AI shouldn't be another expensive tool sitting unused. We identify practical opportunities to use AI and automation to improve efficiency, customer experience and business processes.",
        helpWith: ["AI Chatbots", "AI Customer Support", "AI Appointment Booking", "Voice AI", "AI Agents", "Workflow & Business Automation"],
        bestFor: [
          "Handle repetitive customer questions",
          "Lose leads because of slow response",
          "Spend too much time on manual tasks",
          "Want to improve customer support",
          "Want to explore practical AI opportunities",
        ],
        cta: { label: "Explore AI & Automation", href: "/solutions/ai-automation" },
      },
      {
        key: "websites-ecommerce",
        title: "Websites & E-Commerce",
        tagline: "Your Website Should Do More Than Exist.",
        body: "Your website is often the first serious interaction someone has with your business. We build digital experiences designed to communicate your value, create trust and move visitors toward action.",
        helpWith: ["Business Websites", "Landing Pages", "E-Commerce", "Shopify"],
        bestFor: [
          "Need a new website",
          "Have an outdated website",
          "Need better conversion",
          "Want to move their business online",
          "Want to start or improve online sales",
        ],
        cta: { label: "Explore Websites & E-Commerce", href: "/solutions/websites-ecommerce" },
      },
      {
        key: "lead-generation",
        title: "Lead Generation",
        tagline: "Where Attention Becomes Opportunity.",
        body: "Traffic and followers don't automatically become customers. We build lead-generation systems that connect marketing, landing pages, lead capture, CRM and follow-up.",
        helpWith: ["Lead Funnels", "Lead Campaigns", "Landing Pages", "CRM Integration", "Automated Follow-ups"],
        bestFor: [
          "Need more enquiries",
          "Get traffic but few leads",
          "Generate leads but struggle with follow-up",
          "Lose potential customers",
          "Want a more structured conversion process",
        ],
        cta: { label: "Explore Lead Generation", href: "/solutions/lead-generation" },
      },
      {
        key: "digital-transformation",
        title: "Technology & Digital Transformation",
        tagline: "Build for What's Next.",
        body: "As businesses grow, disconnected processes and outdated systems can become a barrier. We help identify where a change in process or technology would create the most value, and build a practical roadmap toward it.",
        helpWith: ["Digital Transformation Strategy"],
        bestFor: [
          "Rely heavily on manual, disconnected processes",
          "Are unsure what to prioritize as they modernize",
          "Want a clear-eyed roadmap before committing to new systems",
        ],
        cta: { label: "Explore Digital Transformation", href: "/solutions/digital-transformation" },
      },
    ],
  },
  selector: {
    title: "Which Solution Do You Need?",
    body: "Start with the problem. We'll help find the solution.",
    items: [
      { quote: "“People don't know about my business.”", solution: "Digital Marketing", href: "/solutions/digital-marketing" },
      { quote: "“People visit us but don't take action.”", solution: "Websites & E-Commerce", href: "/solutions/websites-ecommerce" },
      { quote: "“We're getting attention but not enough enquiries.”", solution: "Lead Generation", href: "/solutions/lead-generation" },
      { quote: "“We're losing time on repetitive work.”", solution: "AI & Automation", href: "/solutions/ai-automation" },
      { quote: "“Our processes and systems are disconnected.”", solution: "Technology & Digital Transformation", href: "/solutions/digital-transformation" },
      { quote: "“I'm not sure what we actually need.”", solution: "Digital Growth Audit", href: "/growth-audit" },
    ],
    cta: { label: "Get a Digital Growth Audit", href: "/growth-audit" },
  },
  connected: {
    label: "Connected Growth",
    title: "The Best Solution Isn't Always One Service.",
    body: [
      "A business struggling with leads might need marketing to attract the right audience, a website to communicate value, lead generation to capture enquiries, and AI or automation to improve response and follow-up.",
      "That's the AxonVortex approach: build the system around the business, not the service around the sale.",
    ],
    nodes: ["Marketing", "Website", "Lead Generation", "AI or Automation"],
  },
  cta: {
    title: "Don't Know Where to Start?",
    body: [
      "You don't need to choose the technology, platform or service before talking to us. Tell us what you're trying to achieve — we'll help identify the most practical next step.",
    ],
    primary: { label: "Start Your Growth Journey", href: "/contact" },
    secondary: { label: "Get a Digital Growth Audit", href: "/growth-audit" },
  },
};

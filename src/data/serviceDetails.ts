export interface ServiceDetail {
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  benefits: string[];
  features: string[];
  whyChooseUs: string[];
}

export const serviceDetails: Record<string, ServiceDetail> = {
  "Website Development": {
    title: "Website Development",
    tagline: "Responsive, fast, and conversion-focused digital storefronts and web applications.",
    description:
      "We design and develop responsive, fast and conversion-focused websites that help businesses establish a strong digital presence.",
    deliverables: [
      "Business Websites",
      "Landing Pages",
      "E-Commerce Solutions",
      "WordPress Development",
      "Custom Web Applications",
      "Speed & Mobile Optimization",
    ],
    whyChooseUs: [
      "Custom UI/UX architecture shaped around your buyers rather than rigid templates",
      "Clean, responsive layouts tested across mobile, tablet, and desktop viewports",
      "Built-in analytics, conversion tracking, and technical SEO foundations",
      "Modular codebase with full source and domain ownership",
    ],
    benefits: [
      "Clear user journeys that guide visitors toward enquiries or checkout",
      "Consistent visual credibility across every landing page",
      "Direct integration with forms, CRM tools, and payment gateways",
      "Maintainable architecture built to expand as your business grows",
    ],
    features: [
      "Wireframing and interactive UI layouts",
      "Modern React, Vite, WordPress, or Shopify storefronts",
      "Accessible semantic markup and Core Web Vitals optimization",
      "Analytics and pixel event setup",
    ],
  },

  "SEO & Search Visibility": {
    title: "SEO & Search Visibility",
    tagline: "Improve discoverability across search engines and modern answer engines.",
    description:
      "We improve your website's discoverability through technical SEO, content optimisation and search-focused strategies.",
    deliverables: [
      "Technical SEO",
      "On-Page SEO",
      "Keyword Research",
      "Content Optimisation",
      "Local SEO",
      "AEO / Answer-Engine Visibility",
    ],
    whyChooseUs: [
      "Clean technical audits resolving crawl, indexation, and canonical issues",
      "Structured schema markup tailored for search and answer-engine discovery",
      "Search-intent mapping built around real buyer questions",
      "Transparent tracking via Google Search Console and GA4",
    ],
    benefits: [
      "Stronger organic visibility for high-intent local and commercial queries",
      "Well-structured landing pages aligned with what customers actually search",
      "Clean site architecture that search crawlers can index reliably",
      "Long-term search equity supporting your paid acquisition efforts",
    ],
    features: [
      "Technical site health & crawlability audit",
      "Keyword mapping & content architecture",
      "Metadata, heading hierarchy & structured data",
      "Google Business Profile & local search setup",
    ],
  },

  "Brand & Digital Marketing": {
    title: "Brand & Digital Marketing",
    tagline: "Clear positioning, campaign execution, and cohesive brand communication.",
    description:
      "We help brands communicate better, reach the right audience and build stronger digital engagement.",
    deliverables: [
      "Brand Identity",
      "Social Media Management",
      "Performance Marketing",
      "Meta & Google Ads",
      "Influencer Campaigns",
      "Creative Strategy",
    ],
    whyChooseUs: [
      "Brand positioning and paid media managed together for consistent messaging",
      "Direct ad-account transparency with zero markup on platform spend",
      "Creative testing structured around clear audience hypotheses",
      "Creator collaborations vetted for brand fit and real engagement",
    ],
    benefits: [
      "Unified brand voice across organic feeds and paid placements",
      "Targeted campaigns across Meta, Google, and creator channels",
      "Actionable reporting tied to real inquiries and sales",
      "Consistent publishing rhythm without overwhelming your internal team",
    ],
    features: [
      "Channel strategy and monthly campaign planning",
      "Meta & Google Ads campaign setup and optimization",
      "Social calendar execution and community engagement",
      "Creator outreach, briefing, and tracking links",
    ],
  },

  "AI Automation & Integration": {
    title: "AI Automation & Integration",
    tagline: "Connected tools, smarter workflows, and faster response systems.",
    description:
      "We connect tools, automate repetitive processes and build smarter workflows that save time and improve efficiency.",
    deliverables: [
      "AI Integrations",
      "Workflow Automation",
      "Chatbot Integrations",
      "API Integrations",
      "Business Process Automation",
      "CRM & WhatsApp Routing",
    ],
    whyChooseUs: [
      "Practical workflow design built around your actual team operations",
      "Clean API and webhook integrations connecting forms, sheets, and CRMs",
      "AI assistants grounded strictly in your verified business knowledge",
      "Reliable fallback notifications so inquiries never get missed",
    ],
    benefits: [
      "Faster responses to incoming website and social enquiries",
      "Less repetitive manual data entry across disconnected tools",
      "Organized lead pipelines synced automatically to your CRM",
      "24/7 initial customer guidance with clear human handoff",
    ],
    features: [
      "Custom website chatbot and qualification flows",
      "Form-to-CRM and WhatsApp notification pipelines",
      "API bridges between storefronts, databases, and internal apps",
      "Error alerts and clean documentation for your team",
    ],
  },

  "Graphic & Creative Design": {
    title: "Graphic & Creative Design",
    tagline: "Visual systems and campaign assets that make your brand recognizable.",
    description:
      "We create compelling visual experiences that make your brand recognisable and consistent.",
    deliverables: [
      "Social Media Creatives",
      "Marketing Posters",
      "Brand Assets",
      "Promotional Designs",
      "Campaign Visuals",
      "Presentation & Deck Systems",
    ],
    whyChooseUs: [
      "Visual hierarchy shaped for legibility on both mobile feeds and large displays",
      "Cohesive color, typography, and layout systems across every touchpoint",
      "Editable source deliverables ready for ongoing marketing sprints",
      "Thoughtful creative craft balanced with conversion clarity",
    ],
    benefits: [
      "Distinctive brand look that avoids generic template visuals",
      "Consistent creative assets across campaigns, decks, and social channels",
      "Faster campaign launches with reusable modular layouts",
      "Print-ready and web-optimized exports delivered cleanly",
    ],
    features: [
      "Social carousel and campaign ad creative kits",
      "Poster, banner, and promotional collateral design",
      "Typography and visual identity asset libraries",
      "Pitch deck and brand guideline layouts",
    ],
  },
};

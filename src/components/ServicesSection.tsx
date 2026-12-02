import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  Globe,
  Megaphone,
  Monitor,
  Palette,
  Play,
  Search,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import SpotlightCard from "./aceternity/SpotlightCard";
import BorderBeam from "./magicui/BorderBeam";
import ServiceDetailsDialog from "./ServiceDetailsDialog";
import { serviceDetails } from "@/data/serviceDetails";

/* ------------------------------------------------------------------ */
/* Service 1: Website Development — Live Interactive Preview          */
/* ------------------------------------------------------------------ */
const WebsitePreview = () => {
  const [view, setView] = useState<"desktop" | "mobile" | "stack">("desktop");

  return (
    <div className="rounded-xl border border-border bg-background/90 p-3.5 sm:p-4 space-y-3 overflow-hidden shadow-inner">
      {/* Top Bar + Interactive View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border">
        <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
          <Globe className="w-3.5 h-3.5 text-secondary" />
          <span>Responsive Interface Preview</span>
        </div>
        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-muted border border-border text-[10px] font-semibold">
          {[
            { id: "desktop" as const, label: "Desktop", icon: Monitor },
            { id: "mobile" as const, label: "Mobile", icon: Smartphone },
            { id: "stack" as const, label: "Stack", icon: Code2 },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setView(tab.id);
                }}
                className={`px-2 py-1 rounded-md inline-flex items-center gap-1 transition-colors cursor-pointer ${
                  active ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <TabIcon className="w-3 h-3" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {view === "desktop" && (
        <div className="relative rounded-lg border border-border bg-card overflow-hidden group/screen">
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-border bg-muted/60 text-[10px] font-mono text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400/75" />
              <span className="w-2 h-2 rounded-full bg-amber-400/75" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/75" />
            </div>
            <span>https://client-storefront.in</span>
            <span className="text-secondary">Desktop</span>
          </div>
          <div className="relative h-48 sm:h-52 overflow-hidden">
            <img
              src="/dashboard_ui.png"
              alt="Responsive web storefront desktop preview"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/screen:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute bottom-2.5 right-2.5 w-20 sm:w-24 rounded-lg border border-primary/50 bg-background/95 p-1 shadow-xl hidden sm:block">
              <img
                src="/mobile_ui.png"
                alt="Mobile companion layout"
                className="w-full h-24 object-cover object-top rounded"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}

      {view === "mobile" && (
        <div className="h-48 sm:h-52 rounded-lg border border-border bg-muted/30 flex items-center justify-center gap-5 px-4">
          <div className="w-28 h-44 rounded-2xl border-2 border-primary/50 bg-background p-1 shadow-lg overflow-hidden">
            <img
              src="/mobile_ui.png"
              alt="Mobile responsive website preview"
              className="w-full h-full object-cover object-top rounded-xl"
            />
          </div>
          <div className="space-y-2 max-w-[190px]">
            <span className="font-mono text-[10px] uppercase tracking-wider text-secondary block">
              Thumb-First UX
            </span>
            <p className="text-xs font-semibold text-foreground leading-snug">
              Fluid layouts tailored for mobile shoppers and fast enquiries.
            </p>
            <div className="flex flex-wrap gap-1 pt-1">
              {["Tap Targets", "Clean Nav", "Fast Load"].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded bg-card border border-border text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === "stack" && (
        <div className="h-48 sm:h-52 rounded-lg border border-border bg-card p-4 grid grid-cols-2 gap-3 content-center">
          {[
            { label: "Frontend", value: "React, Next.js & WordPress" },
            { label: "Storefronts", value: "Shopify & Custom Checkout" },
            { label: "Performance", value: "Optimized Assets & Caching" },
            { label: "Integrations", value: "CRM, Forms & Analytics" },
          ].map((item) => (
            <div key={item.label} className="p-2.5 rounded-lg border border-border bg-muted/40">
              <span className="font-mono text-[9px] uppercase tracking-wider text-secondary block">
                {item.label}
              </span>
              <span className="text-xs font-semibold text-foreground mt-0.5 block">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service 2: SEO & Search Visibility — Live Search & Schema Preview  */
/* ------------------------------------------------------------------ */
const seoTabs = [
  {
    id: "technical",
    label: "Technical SEO",
    query: "custom business website development india",
    url: "yourbrand.in › solutions › web-engineering",
    title: "Fast, Structured Websites Built for Search Discovery",
    snippet:
      "Clean semantic HTML, XML sitemaps, canonical tags, and Core Web Vitals tuning help crawlers index every key page reliably.",
    checks: ["Semantic Headings", "Canonical Tags", "Schema Markup"],
  },
  {
    id: "local",
    label: "Local SEO",
    query: "brand marketing agency near me",
    url: "maps.google.com › verified-business-profile",
    title: "Your Brand — Verified Local Profile & City Pages",
    snippet:
      "Consistent NAP citations, city-specific service pages, and optimized Google Business profiles capture nearby high-intent searches.",
    checks: ["Google Business", "City Landing Pages", "Local Schema"],
  },
  {
    id: "aeo",
    label: "AEO / AI Search",
    query: "how to connect website forms with crm",
    url: "yourbrand.in › guides › workflow-automation",
    title: "Direct Answer Structure for AI & Search Engines",
    snippet:
      "Structured FAQ blocks, clear entity definitions, and factual copy make your pages readable for search and answer engines.",
    checks: ["FAQPage Schema", "Entity Clarity", "Direct Answers"],
  },
];

const SeoPreview = () => {
  const [activeTab, setActiveTab] = useState(0);
  const current = seoTabs[activeTab];

  return (
    <div className="rounded-xl border border-border bg-background/90 p-3.5 space-y-3 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-muted border border-border text-[10px] font-semibold">
          {seoTabs.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab(idx);
              }}
              className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                activeTab === idx
                  ? "bg-secondary text-slate-950 font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-secondary">Search Preview</span>
      </div>

      {/* Realistic Search Bar */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-card text-xs text-foreground">
        <Search className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
        <span className="truncate font-mono text-[11px]">{current.query}</span>
      </div>

      {/* Real Readable SERP Card + Visibility Curve */}
      <div className="grid grid-cols-12 gap-3 items-stretch">
        <div className="col-span-12 sm:col-span-8 p-3 rounded-lg border border-border bg-card space-y-1.5">
          <span className="font-mono text-[10px] text-secondary block truncate">
            {current.url}
          </span>
          <p className="text-xs sm:text-sm font-bold text-primary leading-snug">
            {current.title}
          </p>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            {current.snippet}
          </p>
        </div>

        <div className="col-span-12 sm:col-span-4 p-3 rounded-lg border border-border bg-card flex flex-col justify-between space-y-2">
          <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
            Discovery Signals
          </span>
          <svg viewBox="0 0 110 38" className="w-full h-8 overflow-visible">
            <defs>
              <linearGradient id="seo-curve" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7C6CFF" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
            <path
              d="M 4 32 C 26 30, 44 24, 62 17 C 78 11, 92 7, 106 4"
              fill="none"
              stroke="url(#seo-curve)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="106" cy="4" r="3" fill="#22D3EE" />
          </svg>
          <div className="flex flex-wrap gap-1">
            {current.checks.map((c) => (
              <span
                key={c}
                className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-muted text-foreground/80"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service 3: Brand & Digital Marketing — Channel Creative Preview    */
/* ------------------------------------------------------------------ */
const MarketingPreview = () => {
  const [channel, setChannel] = useState<"identity" | "meta" | "search">("meta");

  return (
    <div className="rounded-xl border border-border bg-background/90 p-3.5 space-y-3 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-muted border border-border text-[10px] font-semibold">
          {[
            { id: "meta" as const, label: "Social & Meta" },
            { id: "search" as const, label: "Google Ads" },
            { id: "identity" as const, label: "Brand System" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setChannel(tab.id);
              }}
              className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                channel === tab.id
                  ? "bg-primary text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-primary">Campaign Craft</span>
      </div>

      {channel === "meta" && (
        <div className="p-3 rounded-lg border border-border bg-card grid grid-cols-12 gap-3 items-center">
          <div className="col-span-5 h-24 rounded-lg bg-gradient-to-br from-primary/30 via-card to-secondary/25 border border-primary/30 p-2.5 flex flex-col justify-between">
            <span className="font-mono text-[9px] uppercase text-secondary">Creative Hook</span>
            <p className="text-xs font-bold font-display text-foreground leading-tight">
              Clear offer in the first 3 seconds.
            </p>
          </div>
          <div className="col-span-7 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-[9px] font-bold text-white flex items-center justify-center">
                BY
              </span>
              <div>
                <p className="text-[11px] font-bold text-foreground leading-none">Your Brand</p>
                <p className="text-[9px] text-muted-foreground">Sponsored · Feed & Reels</p>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground leading-snug">
              Tailored creative hooks, audience testing, and landing alignment built for real enquiries.
            </p>
            <span className="inline-block px-2.5 py-1 rounded bg-primary/15 border border-primary/35 text-[10px] font-semibold text-primary">
              Explore Offer →
            </span>
          </div>
        </div>
      )}

      {channel === "search" && (
        <div className="p-3.5 rounded-lg border border-border bg-card space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
            <span className="font-bold text-foreground">Sponsored</span>
            <span>·</span>
            <span>yourbrand.in</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-primary">
            High-Intent Search Campaigns | Direct Landing Alignment
          </p>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Targeted exact-match keywords, negative keyword hygiene, and dedicated landing pages matched to buyer intent.
          </p>
        </div>
      )}

      {channel === "identity" && (
        <div className="p-3.5 rounded-lg border border-border bg-card grid grid-cols-12 gap-3 items-center">
          <div className="col-span-6 space-y-1.5">
            <span className="font-mono text-[9px] uppercase text-muted-foreground">
              Brand Tokens
            </span>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#7C6CFF] border border-white/20" />
              <span className="w-6 h-6 rounded-md bg-[#22D3EE] border border-white/20" />
              <span className="w-6 h-6 rounded-md bg-[#090D1F] border border-white/20" />
            </div>
            <p className="text-[11px] text-muted-foreground">Consistent color & tone system</p>
          </div>
          <div className="col-span-6 p-2.5 rounded-lg border border-border bg-muted/40">
            <span className="font-mono text-[9px] text-secondary block">Voice & Messaging</span>
            <p className="text-xs font-bold text-foreground mt-1">
              Clear Positioning Across Web & Social
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service 4: AI Automation & Integration — Interactive Flow Tracer   */
/* ------------------------------------------------------------------ */
const workflowSteps = [
  {
    id: 0,
    title: "Enquiry Trigger",
    role: "Form / Chat",
    detail: "Visitor submits website form or starts a website support chat with service details.",
  },
  {
    id: 1,
    title: "AI Classifier",
    role: "Smart Router",
    detail: "Extracts service intent, validates fields, and assigns priority without manual sorting.",
  },
  {
    id: 2,
    title: "CRM & Alerts",
    role: "Instant Action",
    detail: "Syncs lead to your CRM sheet and triggers an instant WhatsApp/email alert.",
  },
];

const AutomationPreview = () => {
  const [activeStep, setActiveStep] = useState(0);

  const cycleWorkflow = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveStep((prev) => (prev + 1) % workflowSteps.length);
  };

  return (
    <div className="rounded-xl border border-border bg-background/90 p-3.5 space-y-3 overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-secondary">
          <Workflow className="w-3.5 h-3.5" />
          <span>Interactive Workflow Trace</span>
        </span>
        <button
          type="button"
          onClick={cycleWorkflow}
          className="px-2.5 py-1 rounded-md border border-primary/40 bg-primary/15 hover:bg-primary/25 text-[10px] font-semibold text-primary inline-flex items-center gap-1 transition-colors cursor-pointer"
        >
          <Play className="w-2.5 h-2.5 fill-current" />
          <span>Step Flow</span>
        </button>
      </div>

      {/* Connected Nodes */}
      <div className="relative grid grid-cols-3 gap-2 py-1">
        <div
          aria-hidden="true"
          className="absolute left-[16%] right-[16%] top-1/2 -translate-y-1/2 h-[2px] bg-border"
        >
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
            style={{ width: `${(activeStep / (workflowSteps.length - 1)) * 100}%` }}
          />
        </div>

        {workflowSteps.map((step, idx) => {
          const isCurrent = idx === activeStep;
          const isReached = idx <= activeStep;
          return (
            <button
              key={step.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveStep(idx);
              }}
              className={`relative z-10 p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                isCurrent
                  ? "border-primary bg-primary/15 shadow-[0_0_20px_rgba(124,108,255,0.25)]"
                  : isReached
                    ? "border-secondary/45 bg-card"
                    : "border-border bg-card/80 opacity-75"
              }`}
            >
              <span className="font-mono text-[8px] uppercase text-secondary block">
                0{idx + 1} · {step.role}
              </span>
              <span className="text-[11px] font-bold text-foreground block mt-0.5 truncate">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Step Action Payload */}
      <div className="p-2.5 rounded-lg border border-border bg-card text-[11px] text-muted-foreground flex items-start gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
        <span>
          <strong className="text-foreground">{workflowSteps[activeStep].title}: </strong>
          {workflowSteps[activeStep].detail}
        </span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service 5: Graphic & Creative Design — Interactive Artboard Studio */
/* ------------------------------------------------------------------ */
const CreativePreview = () => {
  const [format, setFormat] = useState<"poster" | "carousel" | "type">("poster");

  return (
    <div className="rounded-xl border border-border bg-background/90 p-3.5 space-y-3 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-muted border border-border text-[10px] font-semibold">
          {[
            { id: "poster" as const, label: "Poster" },
            { id: "carousel" as const, label: "Carousel" },
            { id: "type" as const, label: "Typography" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFormat(tab.id);
              }}
              className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                format === tab.id
                  ? "bg-primary text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">SVG · PNG · Print</span>
      </div>

      {format === "poster" && (
        <div className="p-3 rounded-lg border border-border bg-card grid grid-cols-12 gap-3 items-center">
          <div className="col-span-5 h-24 rounded-lg border border-primary/40 bg-gradient-to-br from-primary/25 via-[#131936] to-secondary/20 p-2.5 flex flex-col justify-between">
            <span className="font-mono text-[8px] uppercase tracking-wider text-secondary">
              Launch Poster
            </span>
            <div>
              <p className="text-xs font-extrabold font-display text-white leading-tight">
                BRAND STORY
              </p>
              <p className="text-[9px] text-white/70">Grid-aligned layout</p>
            </div>
          </div>
          <div className="col-span-7 space-y-1.5">
            <p className="text-xs font-bold text-foreground">Campaign Visual Systems</p>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Layered campaign posters, social visuals, and print-ready assets built with consistent grid rules.
            </p>
          </div>
        </div>
      )}

      {format === "carousel" && (
        <div className="p-3 rounded-lg border border-border bg-card grid grid-cols-3 gap-2">
          {["01 Hook Slide", "02 Value Point", "03 Clear CTA"].map((slide, i) => (
            <div
              key={slide}
              className="h-24 rounded-lg border border-border bg-muted/40 p-2 flex flex-col justify-between"
            >
              <span className="font-mono text-[9px] text-primary">Slide {i + 1}</span>
              <span className="text-[11px] font-semibold text-foreground leading-tight">
                {slide.slice(3)}
              </span>
            </div>
          ))}
        </div>
      )}

      {format === "type" && (
        <div className="p-3 rounded-lg border border-border bg-card flex items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[9px] uppercase text-muted-foreground block">
              Display + Editorial
            </span>
            <p className="text-2xl font-extrabold font-display text-foreground mt-0.5">
              Aa <span className="font-editorial text-primary font-normal">Bb</span> Cc
            </p>
          </div>
          <div className="space-y-1 text-right">
            <span className="font-mono text-[10px] text-secondary block">Plus Jakarta Sans</span>
            <span className="font-editorial text-sm text-foreground block">Instrument Serif</span>
            <span className="font-mono text-[10px] text-muted-foreground block">JetBrains Mono</span>
          </div>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service Definitions                                                */
/* ------------------------------------------------------------------ */

const services = [
  {
    id: "web",
    title: "Website Development",
    description:
      "We design and develop responsive, fast and conversion-focused websites that help businesses establish a strong digital presence.",
    icon: Code2,
    features: [
      "Business websites",
      "Landing pages",
      "E-commerce solutions",
      "WordPress development",
      "Custom web applications",
    ],
    preview: <WebsitePreview />,
    featured: true,
  },
  {
    id: "seo",
    title: "SEO & Search Visibility",
    description:
      "We improve your website's discoverability through technical SEO, content optimisation and search-focused strategies.",
    icon: Search,
    features: [
      "Technical SEO",
      "On-page SEO",
      "Keyword research",
      "Content optimisation",
      "Local SEO",
      "AEO / answer-engine visibility",
    ],
    preview: <SeoPreview />,
    featured: false,
  },
  {
    id: "marketing",
    title: "Brand & Digital Marketing",
    description:
      "We help brands communicate better, reach the right audience and build stronger digital engagement.",
    icon: Megaphone,
    features: [
      "Brand identity",
      "Social media management",
      "Performance marketing",
      "Meta and Google Ads",
      "Influencer campaigns",
      "Creative strategy",
    ],
    preview: <MarketingPreview />,
    featured: false,
  },
  {
    id: "automation",
    title: "AI Automation & Integration",
    description:
      "We connect tools, automate repetitive processes and build smarter workflows that save time and improve efficiency.",
    icon: Bot,
    features: [
      "AI integrations",
      "Workflow automation",
      "Chatbot integrations",
      "API integrations",
      "Business process automation",
    ],
    preview: <AutomationPreview />,
    featured: false,
  },
  {
    id: "creative",
    title: "Graphic & Creative Design",
    description:
      "We create compelling visual experiences that make your brand recognisable and consistent.",
    icon: Palette,
    features: [
      "Social media creatives",
      "Marketing posters",
      "Brand assets",
      "Promotional designs",
      "Campaign visuals",
    ],
    preview: <CreativePreview />,
    featured: false,
  },
];

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleExploreService = (title: string) => {
    setSelectedService(title);
    setDialogOpen(true);
  };

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 border-b border-border bg-background overflow-hidden"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Everything Your Brand Needs to{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                Grow
              </span>
              .
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            One digital partner for your website, visibility, marketing and creative growth.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHeroService = service.featured;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={isHeroService ? "lg:col-span-12" : "lg:col-span-6"}
              >
                <SpotlightCard
                  className={`group h-full p-6 sm:p-8 ${
                    isHeroService ? "relative" : "lg:hover:-translate-y-0.5 transition-transform"
                  }`}
                >
                  {isHeroService && <BorderBeam size={240} duration={14} />}

                  <div
                    className={
                      isHeroService
                        ? "grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
                        : "flex flex-col justify-between h-full space-y-6"
                    }
                  >
                    {/* Copy & Features */}
                    <div className={isHeroService ? "lg:col-span-5 space-y-5" : "space-y-5"}>
                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl border border-border bg-muted/70 flex items-center justify-center text-primary">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-xs text-muted-foreground">
                            0{index + 1}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-2xl sm:text-[26px] font-bold font-display text-foreground">
                          {service.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-1">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2 text-xs sm:text-[13px] text-foreground/85"
                          >
                            <Check className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Interactive Representation + Explore CTA */}
                    <div
                      className={
                        isHeroService
                          ? "lg:col-span-7 space-y-4"
                          : "space-y-4 pt-2"
                      }
                    >
                      {service.preview}

                      <div className="pt-2 flex items-center justify-between border-t border-border">
                        <button
                          onClick={() => handleExploreService(service.title)}
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:text-secondary transition-colors cursor-pointer"
                        >
                          <span>Explore Service</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ServiceDetailsDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        service={selectedService ? serviceDetails[selectedService] : null}
      />
    </section>
  );
};

export default ServicesSection;

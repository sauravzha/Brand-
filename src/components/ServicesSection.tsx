import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  Globe,
  Layers,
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
/* Service 1: Website Development — Textured Multi-Device Stage       */
/* ------------------------------------------------------------------ */
const WebsitePreview = () => {
  const [view, setView] = useState<"desktop" | "mobile" | "stack">("desktop");

  return (
    <div className="rounded-2xl border border-border studio-blueprint-panel p-4 sm:p-5 space-y-3.5 overflow-hidden shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/80">
        <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
          <Globe className="w-3.5 h-3.5 text-secondary" />
          <span>Interactive Build Preview</span>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-muted/90 border border-border text-[10px] font-semibold">
          {[
            { id: "desktop" as const, label: "Desktop", icon: Monitor },
            { id: "mobile" as const, label: "Mobile", icon: Smartphone },
            { id: "stack" as const, label: "Architecture", icon: Layers },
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
                className={`relative px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active ? "text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="service-web-tab"
                    className="absolute inset-0 rounded-lg bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <TabIcon className="w-3 h-3 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "desktop" && (
          <motion.div
            key="desktop"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="relative rounded-xl border border-border bg-card overflow-hidden group/screen shadow-lg"
          >
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-border bg-muted/70 text-[10px] font-mono text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
              </div>
              <span>https://yourbrand.in</span>
              <span className="text-secondary">Responsive</span>
            </div>

            <div className="relative h-52 sm:h-60 overflow-hidden">
              <img
                src="/dashboard_ui.png"
                alt="Desktop website interface showcase"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/screen:scale-[1.03]"
                loading="lazy"
              />
              {/* Floating Mobile Frame Overlay */}
              <div className="hidden sm:block absolute bottom-3 right-3 w-24 rounded-xl border border-primary/50 bg-background/95 p-1 shadow-2xl transition-transform duration-300 group-hover/screen:-translate-y-1">
                <img
                  src="/mobile_ui.png"
                  alt="Mobile storefront companion view"
                  className="w-full h-28 object-cover object-top rounded-lg"
                  loading="lazy"
                />
              </div>
              {/* Floating UI Tag */}
              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg border border-white/15 bg-background/85 backdrop-blur-md text-[10px] font-mono text-foreground flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                <span>Conversion-focused layout</span>
              </div>
            </div>
          </motion.div>
        )}

        {view === "mobile" && (
          <motion.div
            key="mobile"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="h-52 sm:h-60 rounded-xl border border-border bg-card/70 flex items-center justify-center gap-6 px-5"
          >
            <div className="w-28 sm:w-32 h-48 rounded-2xl border-2 border-primary/55 bg-background p-1 shadow-xl overflow-hidden flex-shrink-0">
              <img
                src="/mobile_ui.png"
                alt="Mobile responsive website layout"
                className="w-full h-full object-cover object-top rounded-xl"
              />
            </div>
            <div className="space-y-2.5 max-w-[220px]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-secondary block">
                Mobile-First Craft
              </span>
              <p className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                Built for smooth thumb navigation, fast loading, and clear CTAs.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Responsive Grid", "Tap-Safe UI", "Clean Forms"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted border border-border text-foreground/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {view === "stack" && (
          <motion.div
            key="stack"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="h-52 sm:h-60 rounded-xl border border-border bg-card p-4 sm:p-5 grid grid-cols-2 gap-3 content-center"
          >
            {[
              { label: "Web Apps & Sites", value: "React, Next.js & WordPress" },
              { label: "E-Commerce", value: "Shopify & Custom Storefronts" },
              { label: "Technical Base", value: "Clean HTML, Speed & Accessibility" },
              { label: "Connected Tools", value: "Payments, Forms & Analytics" },
            ].map((item) => (
              <div
                key={item.label}
                className="p-3 rounded-xl border border-border bg-muted/40 space-y-1"
              >
                <span className="font-mono text-[9px] uppercase tracking-wider text-secondary block">
                  {item.label}
                </span>
                <span className="text-xs font-semibold text-foreground block leading-snug">
                  {item.value}
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service 2: SEO & Search Visibility — Interactive Search Simulator  */
/* ------------------------------------------------------------------ */
const seoTabs = [
  {
    id: "technical",
    label: "Technical SEO",
    query: "custom business website development india",
    url: "yourbrand.in › solutions › web-engineering",
    title: "Fast, Structured Websites Built for Search Discovery",
    snippet:
      "Clean semantic markup, XML sitemaps, canonical hygiene, and structured metadata help search crawlers index key pages.",
    checks: ["Semantic HTML", "Canonical Tags", "JSON-LD Schema"],
  },
  {
    id: "local",
    label: "Local SEO",
    query: "digital marketing agency near me",
    url: "maps.google.com › verified-business-profile",
    title: "Your Brand — Verified Profile & Service Areas",
    snippet:
      "Consistent business citations, dedicated city pages, and complete Google Business Profile configuration for regional visibility.",
    checks: ["Google Business", "City Pages", "Local Schema"],
  },
  {
    id: "aeo",
    label: "AEO / AI Search",
    query: "how to automate website leads into crm",
    url: "yourbrand.in › guides › workflow-automation",
    title: "Structured Answers Ready for Search & AI Engines",
    snippet:
      "Clear entity hierarchy, FAQ schema blocks, and direct explanatory copy surface cleanly in modern answer engines.",
    checks: ["FAQ Schema", "Entity Clarity", "Direct Answers"],
  },
];

const SeoPreview = () => {
  const [activeTab, setActiveTab] = useState(0);
  const current = seoTabs[activeTab];

  return (
    <div className="rounded-2xl border border-border studio-blueprint-panel p-4 space-y-3 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-muted/90 border border-border text-[10px] font-semibold">
          {seoTabs.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab(idx);
              }}
              className={`relative px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                activeTab === idx
                  ? "text-slate-950 font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeTab === idx && (
                <motion.span
                  layoutId="service-seo-tab"
                  className="absolute inset-0 rounded-lg bg-secondary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-secondary">SERP & AEO</span>
      </div>

      {/* Live Search Query Bar */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-card text-xs text-foreground shadow-sm">
        <Search className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
        <span className="truncate font-mono text-[11px]">{current.query}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-12 gap-3 items-stretch"
        >
          <div className="col-span-12 sm:col-span-8 p-3.5 rounded-xl border border-border bg-card space-y-1.5">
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

          <div className="col-span-12 sm:col-span-4 p-3 rounded-xl border border-border bg-card flex flex-col justify-between space-y-2">
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              Visibility Curve
            </span>
            <svg viewBox="0 0 110 40" className="w-full h-9 overflow-visible">
              <defs>
                <linearGradient id="seo-curve-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7C6CFF" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
              </defs>
              <motion.path
                key={current.id}
                d="M 4 34 C 24 31, 42 25, 62 17 C 78 11, 92 7, 106 4"
                fill="none"
                stroke="url(#seo-curve-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0.2, opacity: 0.5 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
              <circle cx="106" cy="4" r="3" fill="#22D3EE" />
            </svg>
            <div className="flex flex-wrap gap-1">
              {current.checks.map((c) => (
                <span
                  key={c}
                  className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-muted text-foreground/85"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service 3: Brand & Digital Marketing — Channel Deck Switcher       */
/* ------------------------------------------------------------------ */
const MarketingPreview = () => {
  const [channel, setChannel] = useState<"meta" | "search" | "identity">("meta");

  return (
    <div className="rounded-2xl border border-border studio-blueprint-panel p-4 space-y-3 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-muted/90 border border-border text-[10px] font-semibold">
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
              className={`relative px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                channel === tab.id ? "text-white" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {channel === tab.id && (
                <motion.span
                  layoutId="service-marketing-tab"
                  className="absolute inset-0 rounded-lg bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-primary">Multi-Channel</span>
      </div>

      <AnimatePresence mode="wait">
        {channel === "meta" && (
          <motion.div
            key="meta"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-3.5 rounded-xl border border-border bg-card grid grid-cols-12 gap-3 items-center"
          >
            <div className="col-span-5 h-28 rounded-lg bg-gradient-to-br from-primary/30 via-[#121936] to-secondary/25 border border-primary/35 p-3 flex flex-col justify-between">
              <span className="font-mono text-[9px] uppercase text-secondary">Creative Hook</span>
              <p className="text-xs font-extrabold font-display text-white leading-tight">
                Clear value in the first 3 seconds.
              </p>
            </div>
            <div className="col-span-7 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-[10px] font-bold text-white flex items-center justify-center">
                  BY
                </span>
                <div>
                  <p className="text-xs font-bold text-foreground leading-none">Your Brand</p>
                  <p className="text-[10px] text-muted-foreground">Meta Feed & Reels</p>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                Coordinated ad creative, creator UGC, and landing page messaging built to turn attention into enquiries.
              </p>
              <span className="inline-block px-2.5 py-1 rounded-md bg-primary/15 border border-primary/35 text-[10px] font-semibold text-primary">
                Explore Offer →
              </span>
            </div>
          </motion.div>
        )}

        {channel === "search" && (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl border border-border bg-card space-y-2.5 h-[138px] flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
              <span className="px-1.5 py-0.5 rounded bg-muted text-foreground font-bold">
                Sponsored
              </span>
              <span>yourbrand.in</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-primary">
              Search Campaigns Built Around Buyer Intent
            </p>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Structured keyword groups, negative keyword hygiene, and dedicated landing pages matched to each search query.
            </p>
          </motion.div>
        )}

        {channel === "identity" && (
          <motion.div
            key="identity"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl border border-border bg-card grid grid-cols-12 gap-3 items-center h-[138px]"
          >
            <div className="col-span-6 space-y-2">
              <span className="font-mono text-[9px] uppercase text-muted-foreground block">
                Identity Tokens
              </span>
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#7C6CFF] border border-white/20" />
                <span className="w-7 h-7 rounded-lg bg-[#22D3EE] border border-white/20" />
                <span className="w-7 h-7 rounded-lg bg-[#090D1F] border border-white/20" />
              </div>
              <p className="text-[11px] text-muted-foreground">Cohesive palette & tone</p>
            </div>
            <div className="col-span-6 p-3 rounded-lg border border-border bg-muted/40">
              <span className="font-mono text-[9px] text-secondary block">Brand Positioning</span>
              <p className="text-xs font-bold text-foreground mt-1">
                One clear voice across web, ads, and social.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service 4: AI Automation — Auto-Stepping Live Workflow Simulator   */
/* ------------------------------------------------------------------ */
const workflowSteps = [
  {
    id: 0,
    title: "Enquiry Trigger",
    role: "Form / Chat",
    payload: '{ "event": "enquiry_submitted", "source": "website_form" }',
    detail: "Captures visitor enquiries from website forms or AI chat widgets cleanly.",
  },
  {
    id: 1,
    title: "AI Classifier",
    role: "Smart Router",
    payload: '{ "intent": "website_build", "priority": "direct_review" }',
    detail: "Categorizes service requirements and enriches contact records automatically.",
  },
  {
    id: 2,
    title: "CRM & Alerts",
    role: "Instant Sync",
    payload: '{ "crm_synced": true, "whatsapp_alert": "dispatched" }',
    detail: "Syncs lead records to your CRM pipeline and sends instant team alerts.",
  },
];

const AutomationPreview = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflowSteps.length);
    }, 2600);
    return () => clearInterval(id);
  }, [autoPlay]);

  return (
    <div className="rounded-2xl border border-border studio-blueprint-panel p-4 space-y-3 overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-secondary">
          <Workflow className="w-3.5 h-3.5" />
          <span>Connected Node Workflow</span>
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setAutoPlay(false);
            setActiveStep((prev) => (prev + 1) % workflowSteps.length);
          }}
          className="px-2.5 py-1 rounded-lg border border-primary/40 bg-primary/15 hover:bg-primary/25 text-[10px] font-semibold text-primary inline-flex items-center gap-1 transition-colors cursor-pointer"
        >
          <Play className="w-2.5 h-2.5 fill-current" />
          <span>Next Node</span>
        </button>
      </div>

      {/* Connected Nodes */}
      <div className="relative grid grid-cols-3 gap-2 py-1">
        <div
          aria-hidden="true"
          className="absolute left-[16%] right-[16%] top-1/2 -translate-y-1/2 h-[2px] bg-border"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            animate={{ width: `${(activeStep / (workflowSteps.length - 1)) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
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
                setAutoPlay(false);
                setActiveStep(idx);
              }}
              className={`relative z-10 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                isCurrent
                  ? "border-primary bg-primary/15 shadow-[0_0_20px_rgba(124,108,255,0.25)]"
                  : isReached
                    ? "border-secondary/45 bg-card"
                    : "border-border bg-card/85 opacity-75"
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

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="p-2.5 rounded-xl border border-border bg-card space-y-1.5"
        >
          <p className="text-[11px] text-foreground/90">{workflowSteps[activeStep].detail}</p>
          <code className="block font-mono text-[10px] text-secondary truncate">
            {workflowSteps[activeStep].payload}
          </code>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Service 5: Graphic & Creative Design — Interactive Artboard Stage  */
/* ------------------------------------------------------------------ */
const CreativePreview = () => {
  const [format, setFormat] = useState<"poster" | "carousel" | "type">("poster");

  return (
    <div className="rounded-2xl border border-border studio-blueprint-panel p-4 space-y-3 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-muted/90 border border-border text-[10px] font-semibold">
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
              className={`relative px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                format === tab.id ? "text-white" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {format === tab.id && (
                <motion.span
                  layoutId="service-creative-tab"
                  className="absolute inset-0 rounded-lg bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">SVG · PNG · Print</span>
      </div>

      <AnimatePresence mode="wait">
        {format === "poster" && (
          <motion.div
            key="poster"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-3.5 rounded-xl border border-border bg-card grid grid-cols-12 gap-3.5 items-center h-[126px]"
          >
            <div className="col-span-5 h-24 rounded-lg border border-primary/45 bg-gradient-to-br from-primary/30 via-[#121836] to-secondary/25 p-2.5 flex flex-col justify-between transition-transform duration-300 group-hover:-rotate-1">
              <span className="font-mono text-[8px] uppercase tracking-wider text-secondary">
                Campaign Artboard
              </span>
              <div>
                <p className="text-xs font-extrabold font-display text-white leading-tight">
                  BRAND LAUNCH
                </p>
                <p className="text-[9px] text-white/75">Aligned grid system</p>
              </div>
            </div>
            <div className="col-span-7 space-y-1.5">
              <p className="text-xs font-bold text-foreground">Visual Assets & Posters</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Layered campaign visuals, promotional posters, and print-ready exports crafted for visual consistency.
              </p>
            </div>
          </motion.div>
        )}

        {format === "carousel" && (
          <motion.div
            key="carousel"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-3.5 rounded-xl border border-border bg-card grid grid-cols-3 gap-2.5 h-[126px] items-center"
          >
            {["01 Hook Slide", "02 Core Story", "03 Next Step"].map((slide, i) => (
              <div
                key={slide}
                className="h-24 rounded-lg border border-border bg-muted/45 p-2.5 flex flex-col justify-between"
              >
                <span className="font-mono text-[9px] text-primary">Slide 0{i + 1}</span>
                <span className="text-[11px] font-semibold text-foreground leading-tight">
                  {slide.slice(3)}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {format === "type" && (
          <motion.div
            key="type"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl border border-border bg-card flex items-center justify-between gap-4 h-[126px]"
          >
            <div>
              <span className="font-mono text-[9px] uppercase text-muted-foreground block">
                Display + Editorial Pairing
              </span>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-foreground mt-0.5">
                Aa <span className="font-editorial text-primary font-normal">Bb</span> Cc
              </p>
            </div>
            <div className="space-y-1 text-right">
              <span className="font-mono text-[10px] text-secondary block">Plus Jakarta Sans</span>
              <span className="font-editorial text-sm text-foreground block">Instrument Serif</span>
              <span className="font-mono text-[10px] text-muted-foreground block">JetBrains Mono</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
        {/* Header + Quick Index Pills */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="space-y-8 mb-14"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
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
          </div>

          {/* Quick Jump Discipline Strip */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {services.map((s, idx) => (
              <a
                key={s.id}
                href={`#service-${s.id}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card/70 hover:border-primary/50 text-xs font-medium text-foreground/85 hover:text-foreground transition-colors"
              >
                <span className="font-mono text-[10px] text-primary">0{idx + 1}</span>
                <span>{s.title}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Asymmetric Editorial Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHeroService = service.featured;

            return (
              <motion.div
                key={service.id}
                id={`service-${service.id}`}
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

                    <div
                      className={
                        isHeroService ? "lg:col-span-7 space-y-4" : "space-y-4 pt-2"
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

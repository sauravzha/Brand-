import {
  Code2,
  Palette,
  Share2,
  Users2,
  Target,
  Sparkles,
  Bot,
  Cpu,
  Search,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Flame,
  Award,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ServiceDetailsDialog from "./ServiceDetailsDialog";
import { serviceDetails } from "@/data/serviceDetails";
import { useState } from "react";
import TiltCard3D from "./ui/TiltCard3D";

type CategoryFilter = "all" | "web" | "branding" | "marketing" | "ai";

const categories: { id: CategoryFilter; label: string; count: number; icon: LucideIcon }[] = [
  { id: "all", label: "All Capabilities", count: 10, icon: Sparkles },
  { id: "web", label: "Web & SEO", count: 2, icon: Code2 },
  { id: "branding", label: "Brand & Creative", count: 2, icon: Palette },
  { id: "marketing", label: "Paid Ads & Social", count: 3, icon: Target },
  { id: "ai", label: "Automation & AI", count: 3, icon: Bot },
];

const servicesList = [
  {
    number: "01",
    category: "web",
    categoryLabel: "Engineering",
    title: "Website Design & Development",
    tagline: "Fast, conversion-focused websites and full-stack web apps.",
    description:
      "We design and ship responsive marketing sites, landing pages, and e-commerce storefronts engineered for speed and measurable conversion rates.",
    icon: Code2,
    metrics: "90+ PageSpeed · Mobile-First",
    deliverables: [
      "Business & Company Websites",
      "Landing Pages & Lead Funnels",
      "E-commerce Storefronts",
      "Custom Full-Stack Web Apps",
      "Dashboard & Portal Systems",
      "Redesign & Speed Optimization",
    ],
  },
  {
    number: "02",
    category: "branding",
    categoryLabel: "Identity",
    title: "Branding & Brand Identity",
    tagline: "Build a visual system buyers recognize across every channel.",
    description:
      "Clear positioning, logo architecture, typography, and brand guidelines so your product looks consistent across ads, packaging, and web.",
    icon: Palette,
    metrics: "Full Vector Kit · Brand Rules",
    deliverables: [
      "Brand Strategy & Positioning",
      "Logo Design & Visual Identity",
      "Brand Guidelines & Kits",
      "Brand Naming & Taglines",
      "Marketing Collateral",
      "Launch Asset Systems",
    ],
  },
  {
    number: "03",
    category: "marketing",
    categoryLabel: "Organic",
    title: "Social Media Marketing & Management",
    tagline: "Turn daily social feeds into an inbound acquisition channel.",
    description:
      "Scripting, vertical video editing, carousel design, and community engagement managed on a repeatable weekly calendar.",
    icon: Share2,
    metrics: "Reels & Carousels · Weekly Sprints",
    deliverables: [
      "Instagram & Facebook Management",
      "Monthly Content Calendars",
      "Copywriting & Publishing",
      "Reels & Short-Form Video",
      "Comment & DM Community Ops",
      "Monthly Channel Reporting",
    ],
  },
  {
    number: "04",
    category: "marketing",
    categoryLabel: "Creators",
    title: "Influencer Marketing & Brand Collaborations",
    tagline: "Partner with creators whose audience matches your buyers.",
    description:
      "Creator vetting, outreach, briefing, and conversion tracking for UGC ads and sponsored reels across Indian micro and mid-tier creators.",
    icon: Users2,
    metrics: "Vetted Creators · UGC Rights",
    deliverables: [
      "Creator Discovery & Vetting",
      "Micro & Mid-Tier Campaigns",
      "Sponsored Content Briefs",
      "Outreach & Rate Negotiation",
      "Deliverable Coordination",
      "Attribution & ROAS Tracking",
    ],
  },
  {
    number: "05",
    category: "marketing",
    categoryLabel: "Paid Ads",
    title: "Paid Advertising & Performance Marketing",
    tagline: "Structured media buying built around CAC and net margin.",
    description:
      "Full-funnel Meta, Google Search, and YouTube campaigns with weekly creative testing and clean server-side tracking.",
    icon: Target,
    metrics: "3.8x Avg ROAS · Meta CAPI",
    deliverables: [
      "Instagram & Facebook Ads",
      "YouTube Video Campaigns",
      "Google Search & Shopping",
      "Lead Acquisition Funnels",
      "E-commerce ROAS Scaling",
      "Weekly Creative Testing",
    ],
  },
  {
    number: "06",
    category: "branding",
    categoryLabel: "Creative",
    title: "Graphic Design & Creative Production",
    tagline: "Ad creatives and motion assets built for click-through rate.",
    description:
      "Static ads, motion reels, pitch decks, and thumbnails produced in fast iteration cycles to cure creative fatigue.",
    icon: Sparkles,
    metrics: "High-CTR Static & Motion",
    deliverables: [
      "Social Posts & Carousels",
      "Ad Creatives & Banners",
      "Posters, Flyers & Brochures",
      "Investor Pitch Decks",
      "YouTube Thumbnails",
      "Reels & Motion Editing",
    ],
  },
  {
    number: "07",
    category: "ai",
    categoryLabel: "Workflows",
    title: "AI Automation & Business Workflow Automation",
    tagline: "Connect your forms, WhatsApp, and CRM to cut manual follow-up.",
    description:
      "Automated lead capture, instant WhatsApp follow-ups, booking reminders, and sheet-to-CRM pipelines that respond in seconds.",
    icon: Bot,
    metrics: "30+ Hrs/Wk Saved · WhatsApp API",
    deliverables: [
      "Instant Lead Capture Routing",
      "WhatsApp & Email Sequences",
      "Appointment Reminders",
      "CRM Pipeline Sync",
      "Form-to-Sheet Integrations",
      "Follow-Up Escalation Rules",
    ],
  },
  {
    number: "08",
    category: "ai",
    categoryLabel: "AI Systems",
    title: "AI Integration & Intelligent Solutions",
    tagline: "Deploy grounded support bots and internal search over your docs.",
    description:
      "Custom website support assistants, LLM document workflows, and API integrations connected directly to your product catalog and FAQs.",
    icon: Cpu,
    metrics: "24/7 Support · Custom Knowledge",
    deliverables: [
      "Website Support Assistants",
      "24/7 Qualification Chatbots",
      "Internal Knowledge Search",
      "Document Processing Flows",
      "Catalog Q&A Assistants",
      "LLM API Integrations",
    ],
  },
  {
    number: "09",
    category: "web",
    categoryLabel: "Search",
    title: "SEO & Search Visibility",
    tagline: "Capture high-intent search demand without paying per click.",
    description:
      "Technical site audits, city and service landing pages, schema markup, and Google Business Profile optimization.",
    icon: Search,
    metrics: "Technical SEO · Local Map Pack",
    deliverables: [
      "Technical Site Audits",
      "Keyword & Gap Research",
      "On-Page Optimization",
      "Service & City Landing Pages",
      "Google Business Profile SEO",
      "Rank & Traffic Reporting",
    ],
  },
  {
    number: "10",
    category: "ai",
    categoryLabel: "Pipeline",
    title: "Lead Generation & Business Growth",
    tagline: "Turn paid and organic attention into qualified booked calls.",
    description:
      "End-to-end funnel architecture combining high-converting landing pages, multi-step qualification forms, and CRM follow-up.",
    icon: TrendingUp,
    metrics: "Qualified SQLs · CRM Sync",
    deliverables: [
      "Acquisition Funnel Strategy",
      "Dedicated Landing Pages",
      "Multi-Step Lead Forms",
      "CRM Stage Architecture",
      "Automated Follow-Up Cadence",
      "Conversion Attribution",
    ],
  },
];

const operatingPrinciples = [
  {
    title: "100% In-House Squad",
    detail: "Direct communication with the engineers, buyers, and editors running your account.",
    icon: ShieldCheck,
  },
  {
    title: "Automated Ops",
    detail: "CRM, WhatsApp, and tracking workflows wired before ad spend scales.",
    icon: Cpu,
  },
  {
    title: "Unit-Economics First",
    detail: "Campaign decisions follow CAC, payback window, and contribution margin.",
    icon: Flame,
  },
  {
    title: "Full Asset Ownership",
    detail: "Every ad account, domain, codebase, and design file stays in your name.",
    icon: Award,
  },
];

const ServicesSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleLearnMore = (title: string) => {
    setSelectedService(title);
    setDialogOpen(true);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const filteredServices =
    selectedCategory === "all"
      ? servicesList
      : servicesList.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="relative isolate overflow-hidden border-b border-border bg-background py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-24 h-[28rem] w-[28rem] rounded-full bg-[#675BFF]/10 blur-[110px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[22rem] w-[22rem] rounded-full bg-[#36CFFF]/[0.07] blur-[100px]" />
      <div className="container relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">02 · Capabilities</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Ten disciplines under one roof—built to ship{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                together
              </span>
              .
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            When your web developer, media buyer, creative editor, and CRM builder sit on different teams, conversion breaks in the handoff. We keep all four aligned.
          </p>
        </motion.div>

        {/* 4 Operating Principles */}
        <div className="mb-14 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {operatingPrinciples.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group space-y-2 rounded-2xl border border-white/[0.08] bg-card/55 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#8275FF]/45 hover:bg-card/80"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{pillar.detail}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Spring Animated Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                  isActive
                    ? "text-background border-foreground"
                    : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="services-category-pill"
                    className="absolute inset-0 rounded-lg bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 font-mono text-[10px] px-1.5 py-0.5 rounded ${
                    isActive ? "bg-background/15 text-background" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Services 3D Tilt Bento Grid */}
        <motion.div layout className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.number}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                >
                  <TiltCard3D
                    tiltStrength={5}
                    onClick={() => handleLearnMore(service.title)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleLearnMore(service.title);
                      }
                    }}
                    className="group relative h-full cursor-pointer overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-card via-card to-[#15152B]/80 p-6 shadow-[0_18px_55px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8275FF]/45 hover:shadow-[0_24px_70px_rgba(64,54,160,0.18)] sm:p-7"
                  >
                    <div className="flex flex-col justify-between h-full">
                      <div className="space-y-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <div className="w-11 h-11 rounded-xl border border-border bg-muted/60 flex items-center justify-center text-foreground group-hover:border-primary/60 group-hover:text-primary transition-colors shadow-sm">
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-bold text-primary">
                                  {service.number}
                                </span>
                                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                                  {service.categoryLabel}
                                </span>
                              </div>
                              <p className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5">
                                {service.metrics}
                              </p>
                            </div>
                          </div>

                          <div className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/40 transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm font-medium text-foreground/90">{service.tagline}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">
                            {service.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.deliverables.map((item) => (
                            <div key={item} className="flex items-center gap-2 text-xs text-foreground/85">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                              <span className="truncate">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-5 mt-5 border-t border-border flex items-center justify-between text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                        <span>Inspect full scope & deliverables</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Closing Studio CTA Bar */}
        <div className="mt-16 flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-[#17172B] via-card to-[#101C2C] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.2)] sm:p-10 lg:flex-row lg:items-center">
          <div className="space-y-2 max-w-xl">
            <span className="studio-eyebrow">Custom Scope</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-foreground">
              Need website engineering, media buying, and CRM automation wired together?
            </h3>
            <p className="text-sm text-muted-foreground">
              Send your store or website URL and target monthly budget. We respond within 6 hours with a tailored scope and 25-minute audit call.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <button
              onClick={() => scrollTo("contact")}
              className="btn-studio-primary px-6 py-3 rounded-xl text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Request a Scope Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollTo("roi-calculator")}
              className="px-5 py-3 rounded-xl border border-border bg-background hover:bg-muted text-xs sm:text-sm font-semibold text-foreground inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Estimate ROAS</span>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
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

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  Globe,
  Megaphone,
  Palette,
  Search,
  Sparkles,
  Workflow,
} from "lucide-react";
import SpotlightCard from "./aceternity/SpotlightCard";
import BorderBeam from "./magicui/BorderBeam";
import ServiceDetailsDialog from "./ServiceDetailsDialog";
import { serviceDetails } from "@/data/serviceDetails";

/* ------------------------------------------------------------------ */
/* Distinct Mini-Visual Mockups per Service (Section 4 Spec)          */
/* ------------------------------------------------------------------ */

const WebsitePreview = () => (
  <div className="relative rounded-xl border border-border bg-background/85 p-3.5 overflow-hidden shadow-inner">
    {/* Browser Chrome */}
    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-border">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-rose-400/70" />
        <span className="w-2 h-2 rounded-full bg-amber-400/70" />
        <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
      </div>
      <div className="px-2.5 py-0.5 rounded bg-muted text-[10px] font-mono text-muted-foreground flex items-center gap-1">
        <Globe className="w-2.5 h-2.5 text-secondary" />
        <span>client-platform.in</span>
      </div>
      <span className="text-[10px] font-mono text-primary">UI</span>
    </div>

    {/* Layered Interface Composition */}
    <div className="grid grid-cols-12 gap-2.5 items-center">
      <div className="col-span-7 space-y-2 transition-transform duration-300 group-hover:translate-x-0.5">
        <div className="h-2.5 w-16 rounded bg-primary/30" />
        <div className="h-4 w-4/5 rounded bg-foreground/85" />
        <div className="h-2.5 w-full rounded bg-muted-foreground/30" />
        <div className="h-2.5 w-3/4 rounded bg-muted-foreground/20" />
        <div className="pt-1 flex gap-2">
          <span className="h-6 px-2.5 rounded-md bg-primary text-[10px] font-semibold text-white inline-flex items-center">
            Get Started
          </span>
          <span className="h-6 px-2.5 rounded-md border border-border bg-card text-[10px] text-muted-foreground inline-flex items-center">
            Preview
          </span>
        </div>
      </div>

      {/* Floating UI Module */}
      <div className="col-span-5 space-y-2 transition-transform duration-300 group-hover:-translate-y-1">
        <div className="p-2.5 rounded-lg border border-secondary/35 bg-secondary/10 space-y-1.5">
          <div className="flex items-center justify-between text-[9px] font-mono text-secondary">
            <span>Responsive Grid</span>
            <span>Ready</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className="h-6 rounded bg-primary/25" />
            <div className="h-6 rounded bg-secondary/25" />
            <div className="h-6 rounded bg-primary/20" />
          </div>
        </div>
        <div className="p-2 rounded-lg border border-border bg-card/90 flex items-center justify-between text-[9px] font-mono text-muted-foreground">
          <span>Checkout Flow</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
      </div>
    </div>
  </div>
);

const SeoPreview = () => (
  <div className="rounded-xl border border-border bg-background/85 p-3.5 space-y-3 overflow-hidden">
    {/* Search Bar */}
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card text-[11px] text-muted-foreground">
      <Search className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
      <span className="truncate">digital studio website & search optimization</span>
    </div>

    <div className="grid grid-cols-12 gap-2.5 items-end">
      {/* SERP Result Block */}
      <div className="col-span-7 p-2.5 rounded-lg border border-border bg-card/90 space-y-1.5">
        <span className="font-mono text-[9px] text-secondary block">Structured Search Snippet</span>
        <div className="h-2.5 w-5/6 rounded bg-primary/50" />
        <div className="h-2 w-full rounded bg-muted-foreground/25" />
        <div className="h-2 w-2/3 rounded bg-muted-foreground/20" />
      </div>

      {/* Abstract Analytics Trajectory (no fabricated stats) */}
      <div className="col-span-5 p-2 rounded-lg border border-border bg-card/80">
        <span className="font-mono text-[9px] text-muted-foreground block mb-1">Visibility Trend</span>
        <svg viewBox="0 0 110 42" className="w-full h-9 overflow-visible">
          <defs>
            <linearGradient id="seo-line-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C6CFF" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <path
            d="M 4 36 C 22 33, 38 28, 56 21 C 74 14, 90 9, 106 4"
            fill="none"
            stroke="url(#seo-line-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="transition-all duration-500"
          />
          <circle cx="106" cy="4" r="3" fill="#22D3EE" />
        </svg>
      </div>
    </div>
  </div>
);

const MarketingPreview = () => (
  <div className="rounded-xl border border-border bg-background/85 p-3.5 space-y-2.5 overflow-hidden">
    <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
      <span className="text-primary font-semibold">Campaign Creative Hub</span>
      <span>Meta · Google · Social</span>
    </div>

    <div className="grid grid-cols-12 gap-2.5">
      {/* Social / Ad Creative Mockup */}
      <div className="col-span-7 p-2.5 rounded-lg border border-border bg-card space-y-2 transition-transform duration-300 group-hover:-translate-y-0.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-secondary" />
          <div className="space-y-1 flex-1">
            <div className="h-2 w-16 rounded bg-foreground/75" />
            <div className="h-1.5 w-10 rounded bg-muted-foreground/40" />
          </div>
        </div>
        <div className="h-14 rounded-md bg-gradient-to-br from-primary/25 via-card to-secondary/20 border border-white/10 flex items-center justify-center">
          <span className="font-mono text-[9px] text-foreground/80">Brand Campaign Visual</span>
        </div>
      </div>

      {/* Identity Palette & Format Tags */}
      <div className="col-span-5 space-y-2">
        <div className="p-2 rounded-lg border border-border bg-card space-y-1.5">
          <span className="font-mono text-[9px] text-muted-foreground block">Palette</span>
          <div className="flex gap-1.5">
            <span className="w-4 h-4 rounded bg-primary" />
            <span className="w-4 h-4 rounded bg-secondary" />
            <span className="w-4 h-4 rounded bg-foreground" />
          </div>
        </div>
        <div className="p-2 rounded-lg border border-border bg-card text-[9px] font-mono text-muted-foreground space-y-1">
          <div className="flex items-center justify-between">
            <span>Ad Creative</span>
            <span className="text-secondary">Active</span>
          </div>
          <div className="h-1.5 w-full rounded bg-muted overflow-hidden">
            <div className="h-full w-3/4 bg-gradient-to-r from-primary to-secondary rounded" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const AutomationPreview = () => (
  <div className="rounded-xl border border-border bg-background/85 p-3.5 space-y-3 overflow-hidden">
    <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
      <span className="inline-flex items-center gap-1.5 text-secondary">
        <Workflow className="w-3 h-3" /> Connected Workflow
      </span>
      <span>API · Webhooks</span>
    </div>

    <div className="relative flex items-center justify-between gap-2 py-2">
      {/* Animated SVG connecting line */}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 20"
        className="absolute inset-x-4 top-1/2 -translate-y-1/2 w-[calc(100%-2rem)] h-5 pointer-events-none"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="10"
          x2="300"
          y2="10"
          stroke="rgba(124,108,255,0.35)"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <line
          x1="0"
          y1="10"
          x2="300"
          y2="10"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeDasharray="24 276"
          className="animate-[shimmer_2.4s_linear_infinite]"
        />
      </svg>

      {[
        { label: "Enquiry Form", sub: "Trigger" },
        { label: "AI Router", sub: "Process" },
        { label: "CRM & WhatsApp", sub: "Action" },
      ].map((node, i) => (
        <div
          key={node.label}
          className={`relative z-10 px-2.5 py-2 rounded-lg border bg-card text-center min-w-[82px] transition-all duration-300 ${
            i === 1
              ? "border-primary/50 shadow-[0_0_16px_rgba(124,108,255,0.2)]"
              : "border-border group-hover:border-secondary/45"
          }`}
        >
          <span className="font-mono text-[8px] uppercase text-secondary block">{node.sub}</span>
          <span className="text-[10px] font-semibold text-foreground">{node.label}</span>
        </div>
      ))}
    </div>
  </div>
);

const CreativePreview = () => (
  <div className="rounded-xl border border-border bg-background/85 p-3.5 overflow-hidden">
    <div className="grid grid-cols-12 gap-2.5 items-center">
      {/* Typography Specimen Artboard */}
      <div className="col-span-6 p-3 rounded-lg border border-border bg-card space-y-1.5 transition-transform duration-300 group-hover:-rotate-1">
        <span className="font-mono text-[9px] text-muted-foreground uppercase">Type System</span>
        <p className="text-xl font-extrabold font-display tracking-tight text-foreground leading-none">
          Aa <span className="font-editorial text-primary font-normal">Bb</span>
        </p>
        <div className="flex items-center gap-1 pt-1">
          <span className="h-1.5 w-8 rounded bg-primary/70" />
          <span className="h-1.5 w-5 rounded bg-secondary/70" />
        </div>
      </div>

      {/* Layered Visual Cards */}
      <div className="col-span-6 relative h-24">
        <div className="absolute right-2 top-0 w-24 h-20 rounded-lg border border-primary/35 bg-gradient-to-br from-primary/20 to-card p-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
          <span className="font-mono text-[8px] text-primary block">Brand Poster</span>
          <div className="mt-2 h-8 rounded bg-primary/20 border border-primary/25" />
        </div>
        <div className="absolute left-0 bottom-0 w-24 h-16 rounded-lg border border-secondary/35 bg-card/95 p-2 shadow-md transition-transform duration-300 group-hover:-translate-x-1">
          <span className="font-mono text-[8px] text-secondary block">Social Kit</span>
          <div className="mt-1.5 flex gap-1">
            <div className="w-5 h-5 rounded bg-secondary/25" />
            <div className="flex-1 h-5 rounded bg-muted" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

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
            // Asymmetric rhythm: Service 1 spans full 12 cols on lg with split layout; Services 2-5 form balanced 6-col pairs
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
                    <div className={isHeroService ? "lg:col-span-6 space-y-5" : "space-y-5"}>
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

                    {/* Visual UI Mockup + Explore CTA */}
                    <div
                      className={
                        isHeroService
                          ? "lg:col-span-6 space-y-4"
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

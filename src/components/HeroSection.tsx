import { useState, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers, Box, Rotate3D } from "lucide-react";
import TiltCard3D from "./ui/TiltCard3D";
import AnimatedNumber from "./ui/AnimatedNumber";

const StudioOrbital3D = lazy(() => import("./3d/StudioOrbital3D"));
const ShowcaseDevices3D = lazy(() => import("./3d/ShowcaseDevices3D"));

type VerticalKey = "d2c" | "b2b" | "local";
type StageMode = "blueprint" | "devices";

interface VerticalBlueprint {
  label: string;
  targetRoas: string;
  sprintWindow: string;
  trackingStack: string;
  channels: { name: string; share: number; role: string }[];
  deliverables: string[];
}

const verticalBlueprints: Record<VerticalKey, VerticalBlueprint> = {
  d2c: {
    label: "D2C & E-Commerce",
    targetRoas: "3.5x – 4.5x",
    sprintWindow: "14–21 Days to Signal",
    trackingStack: "Meta CAPI + GA4 Server-Side + Shopify Checkout",
    channels: [
      { name: "Meta Video & UGC Ads", share: 60, role: "Cold hook testing & retargeting" },
      { name: "Google Shopping & Search", share: 25, role: "High-intent SKU capture" },
      { name: "WhatsApp & Email Flows", share: 15, role: "Cart recovery & repeat LTV" },
    ],
    deliverables: [
      "20+ ad creative variations per sprint",
      "Bundle pricing & checkout CRO audit",
      "Automated WhatsApp replenishment flows",
    ],
  },
  b2b: {
    label: "B2B & SaaS",
    targetRoas: "4.0x – 6.2x",
    sprintWindow: "30 Days to Qualified SQLs",
    trackingStack: "GA4 + HubSpot CRM + Offline Conversion Sync",
    channels: [
      { name: "Google High-Intent Search", share: 50, role: "Category & competitor capture" },
      { name: "LinkedIn Thought-Leader Ads", share: 35, role: "Decision-maker account targeting" },
      { name: "Interactive Demo Funnels", share: 15, role: "Landing conversion & lead scoring" },
    ],
    deliverables: [
      "Single-theme search ad group rebuild",
      "Product-led landing pages & calculators",
      "Automated CRM routing under 60 seconds",
    ],
  },
  local: {
    label: "Clinics, EdTech & Services",
    targetRoas: "3.0x – 4.2x",
    sprintWindow: "10–14 Days to Booked Calls",
    trackingStack: "Call Tracking + WhatsApp Webhook + GMB Insights",
    channels: [
      { name: "Google Local & Search Ads", share: 50, role: "City & pin-code intent capture" },
      { name: "Instagram Reels & Lead Ads", share: 35, role: "Founder trust & proof clips" },
      { name: "WhatsApp Qualification Bot", share: 15, role: "Instant slot booking & reminders" },
    ],
    deliverables: [
      "Regional Hindi & English ad hooks",
      "Google Business Profile & map-pack SEO",
      "Automated WhatsApp appointment reminders",
    ],
  },
};

const HeroSection = () => {
  const [selectedVertical, setSelectedVertical] = useState<VerticalKey>("d2c");
  const [stageMode, setStageMode] = useState<StageMode>("blueprint");
  const activePlan = verticalBlueprints[selectedVertical];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-border overflow-hidden"
    >
      {/* Architectural Grid + Radial Warmth */}
      <div className="absolute inset-0 studio-grid-bg opacity-35 pointer-events-none" />
      <div
        className="absolute inset-x-0 top-0 h-[440px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 62% 15%, hsl(var(--primary) / 0.14), transparent 72%)",
        }}
      />

      {/* Ambient Interactive 3D Geometric Lattice behind Right Stage */}
      <div className="hidden lg:block absolute right-[-4%] top-12 w-[560px] h-[560px] opacity-65 pointer-events-none z-0">
        <Suspense fallback={null}>
          <StudioOrbital3D />
        </Suspense>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Editorial Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg border border-border bg-card/85 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Brandयात्रा Studio · Performance, Web & AI Systems
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-extrabold font-display tracking-tight leading-[1.04] text-foreground">
              <span className="block">We build brands buyers</span>
              <span className="block">
                remember—and{" "}
                <span className="font-editorial text-primary font-normal tracking-normal text-[1.1em]">
                  funnels
                </span>
              </span>
              <span className="block">that pay back ad spend.</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Most agencies hand you slides and vanity clicks. Brandयात्रा pairs conversion websites,
              Meta and Google media buying, SEO, and automated WhatsApp/CRM workflows under one in-house team.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="btn-studio-primary rounded-xl px-7 h-12 text-sm shadow-lg"
              >
                <span>Schedule a Growth Audit</span>
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                onClick={() => scrollToSection("before-after")}
                variant="outline"
                size="lg"
                className="rounded-xl px-6 h-12 text-sm bg-card/90 backdrop-blur-md hover:bg-muted border-border"
              >
                <span>Inspect Audited Case Studies</span>
                <ArrowUpRight className="ml-2 w-4 h-4 text-muted-foreground" />
              </Button>
            </div>

            {/* Key Verified Studio Benchmarks with Rolling Numbers */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border max-w-xl">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                  <AnimatedNumber value={10} prefix="₹" suffix="Cr+" formatLocale={false} />
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Ad spend managed profitably
                </p>
              </div>
              <div className="border-l border-border pl-4">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                  <AnimatedNumber value={3.8} decimals={1} suffix="x" />
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Average blended ROAS
                </p>
              </div>
              <div className="border-l border-border pl-4">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                  <AnimatedNumber value={98} suffix="%" formatLocale={false} />
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  6-month client retention
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Interactive 3D Tilt Console + Live 3D Device Stage Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <TiltCard3D tiltStrength={5} className="shadow-2xl">
              {/* Console Header with Mode Switcher */}
              <div className="px-4 sm:px-5 py-3.5 border-b border-border bg-muted/50 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
                    {stageMode === "blueprint" ? "Growth Blueprint" : "3D Product Stage"}
                  </span>
                </div>

                {/* Toggle Blueprint vs 3D Devices */}
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-background/80 border border-border text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setStageMode("blueprint")}
                    className={`relative px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      stageMode === "blueprint" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {stageMode === "blueprint" && (
                      <motion.span
                        layoutId="hero-stage-tab"
                        className="absolute inset-0 rounded-md bg-muted border border-border -z-0"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1">
                      <Layers className="w-3 h-3" />
                      Model
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStageMode("devices")}
                    className={`relative px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      stageMode === "devices" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {stageMode === "devices" && (
                      <motion.span
                        layoutId="hero-stage-tab"
                        className="absolute inset-0 rounded-md bg-primary/15 border border-primary/40 -z-0"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1">
                      <Box className="w-3 h-3 text-primary" />
                      3D View
                    </span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {stageMode === "devices" ? (
                  <motion.div
                    key="devices-stage"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="p-4 sm:p-5 space-y-3"
                  >
                    <div className="h-[340px] sm:h-[370px] w-full rounded-xl border border-border bg-gradient-to-b from-muted/60 to-background/80 relative overflow-hidden">
                      <Suspense
                        fallback={
                          <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground font-mono">
                            Loading 3D Stage...
                          </div>
                        }
                      >
                        <ShowcaseDevices3D />
                      </Suspense>

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-background/85 backdrop-blur-md border border-border text-foreground">
                          <Rotate3D className="w-3 h-3 text-primary" />
                          Drag to inspect 3D Web & Mobile builds
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => scrollToSection("services")}
                      className="w-full py-2.5 px-4 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Explore Web & Mobile Deliverables</span>
                      <ArrowRight className="w-3.5 h-3.5 text-primary" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="blueprint-stage"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Vertical Switcher with Spring Tab */}
                    <div className="p-5 pb-4 border-b border-border">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mb-2.5">
                        Select Business Model
                      </p>
                      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted border border-border">
                        {(Object.keys(verticalBlueprints) as VerticalKey[]).map((key) => {
                          const active = selectedVertical === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setSelectedVertical(key)}
                              className={`relative px-2.5 py-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                                active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="hero-vertical-pill"
                                  className="absolute inset-0 rounded-lg bg-card border border-border shadow-sm"
                                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                />
                              )}
                              <span className="relative z-10">
                                {key === "d2c" ? "D2C Store" : key === "b2b" ? "B2B SaaS" : "Local / EdTech"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Blueprint Readout */}
                    <div className="p-5 space-y-5">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                            Target ROAS Range
                          </span>
                          <span className="font-mono text-xl font-bold text-primary tabular-nums mt-1 block">
                            {activePlan.targetRoas}
                          </span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                            Time to Signal
                          </span>
                          <span className="text-sm font-bold text-foreground mt-1.5 block">
                            {activePlan.sprintWindow}
                          </span>
                        </div>
                      </div>

                      {/* Channel Budget Allocation Bars */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            Recommended Channel Split
                          </span>
                          <span className="text-[11px] text-muted-foreground">{activePlan.label}</span>
                        </div>
                        <div className="space-y-2.5">
                          {activePlan.channels.map((ch) => (
                            <div key={ch.name} className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-foreground">{ch.name}</span>
                                <span className="font-mono font-semibold text-foreground tabular-nums">
                                  {ch.share}%
                                </span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                                <motion.div
                                  className="h-full bg-primary rounded-full"
                                  initial={false}
                                  animate={{ width: `${ch.share}%` }}
                                  transition={{ duration: 0.45, ease: "easeOut" }}
                                />
                              </div>
                              <p className="text-[11px] text-muted-foreground">{ch.role}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-border space-y-2">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Tracking: <span className="text-foreground">{activePlan.trackingStack}</span>
                        </p>
                        <ul className="space-y-1.5 pt-1">
                          {activePlan.deliverables.map((item) => (
                            <li key={item} className="flex items-center gap-2 text-xs text-foreground/90">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => scrollToSection("roi-calculator")}
                        className="w-full py-2.5 px-4 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Model Your Own Budget in ROI Calculator</span>
                        <ArrowRight className="w-3.5 h-3.5 text-primary" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

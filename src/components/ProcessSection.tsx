import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Target, Rocket, BarChart3, CheckCircle2, ArrowRight } from "lucide-react";
import TiltCard3D from "./ui/TiltCard3D";

const processSteps = [
  {
    number: "01",
    window: "Week 1",
    title: "Audit & Unit Economics",
    description:
      "We inspect your ad accounts, landing page speed, GA4/CAPI tracking, margins, and competitor creatives before touching a rupee of spend.",
    icon: Search,
    details: [
      "Ad account & pixel/CAPI audit",
      "Landing page conversion teardown",
      "Competitor offer & creative review",
      "Target CAC & ROAS guardrails",
    ],
  },
  {
    number: "02",
    window: "Week 2",
    title: "Funnel & Creative Architecture",
    description:
      "We fix broken landing pages, structure campaigns by buyer intent, wire WhatsApp/CRM capture, and script the first batch of creatives.",
    icon: Target,
    details: [
      "Dedicated campaign & ad set structure",
      "High-converting landing page build",
      "WhatsApp & CRM lead routing",
      "Initial hook & copy scripts",
    ],
  },
  {
    number: "03",
    window: "Weeks 3–8",
    title: "Weekly Creative & Bid Sprints",
    description:
      "Campaigns go live with weekly creative refreshes, negative-keyword pruning, and budget shifts toward winning hooks.",
    icon: Rocket,
    details: [
      "Weekly static & UGC creative drops",
      "Search term & placement pruning",
      "Landing page A/B tests",
      "Real-time spend pacing",
    ],
  },
  {
    number: "04",
    window: "Ongoing",
    title: "Reporting & Compounding Scale",
    description:
      "Bi-weekly reviews tie ad spend directly to net orders and sales calls, expanding winning angles into new formats and channels.",
    icon: BarChart3,
    details: [
      "Blended MER & cohort reporting",
      "Bi-weekly founder strategy reviews",
      "Retention & repeat-buyer flows",
      "New channel expansion",
    ],
  },
];

const ProcessSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = processSteps[activeIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <section id="process" className="py-20 sm:py-28 border-b border-border bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">04 · Execution Cadence</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Four operating phases from{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                audit
              </span>{" "}
              to scale.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Predictable weekly execution with clear owners, live dashboards, and zero agency mystery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {processSteps.map((step, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-full text-left p-5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-4 overflow-hidden ${
                    isSelected
                      ? "border-primary bg-card shadow-sm"
                      : "border-border bg-card/40 hover:bg-card hover:border-foreground/25"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="process-active-bar"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono text-xs font-bold mt-1 ${
                        isSelected ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                        {step.window}
                      </span>
                      <h3 className="text-base font-bold font-display text-foreground mt-0.5">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 mt-1 flex-shrink-0 transition-transform ${
                      isSelected ? "text-primary translate-x-0.5" : "text-muted-foreground"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <TiltCard3D tiltStrength={4} className="p-6 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.number}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-border pb-5">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl border border-border bg-muted/60 flex items-center justify-center text-primary">
                        <ActiveIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-primary uppercase tracking-wider">
                          Phase {activeStep.number} · {activeStep.window}
                        </span>
                        <h3 className="text-2xl font-bold font-display text-foreground">
                          {activeStep.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {activeStep.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {activeStep.details.map((detail) => (
                      <div
                        key={detail}
                        className="p-3.5 rounded-xl border border-border bg-muted/30 flex items-center gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-foreground">{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

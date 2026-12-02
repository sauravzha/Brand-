import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, TrendingUp, CheckCircle2, XCircle, Building2, Calendar, Target } from "lucide-react";
import { Button } from "./ui/button";

interface CaseTransformation {
  id: string;
  client: string;
  industry: string;
  timeline: string;
  summary: string;
  challenge: string;
  solution: string;
  before: {
    label: string;
    metrics: { name: string; value: string; note: string }[];
  };
  after: {
    label: string;
    metrics: { name: string; value: string; note: string }[];
  };
  keyTakeaways: string[];
  founderQuote: {
    text: string;
    author: string;
    title: string;
  };
}

const transformations: CaseTransformation[] = [
  {
    id: "techstart",
    client: "B2B Productivity SaaS",
    industry: "B2B SaaS / Workflow Software",
    timeline: "90-Day Sprint",
    summary: "Cut cost per qualified demo by 65% and scaled monthly bookings from 18 to 94.",
    challenge:
      "High cost per acquisition (₹4,800/lead) on broad Google search keywords paired with a slow, generic landing page.",
    solution:
      "Rebuilt exact-match search ad groups, shipped an interactive product tour landing page, and synced HubSpot offline conversions.",
    before: {
      label: "Before Brandयात्रा",
      metrics: [
        { name: "Cost Per Lead", value: "₹4,800", note: "Broad-match waste" },
        { name: "Monthly Demos", value: "18", note: "Slow sales velocity" },
        { name: "Landing Page CVR", value: "1.8%", note: "High mobile bounce" },
        { name: "Organic Traffic", value: "850/mo", note: "Thin brand search" },
      ],
    },
    after: {
      label: "After 90 Days",
      metrics: [
        { name: "Cost Per Lead", value: "₹1,650", note: "65% CAC reduction" },
        { name: "Monthly Demos", value: "94", note: "5.2x pipeline volume" },
        { name: "Landing Page CVR", value: "6.4%", note: "3.5x conversion lift" },
        { name: "Organic Traffic", value: "12,400/mo", note: "14.5x organic lift" },
      ],
    },
    keyTakeaways: [
      "Interactive product tour lifted visitor-to-demo conversion by 42%.",
      "Consolidated 14 unfocused ad sets into 3 high-intent buyer campaigns.",
      "Automated HubSpot lead routing and instant calendar booking.",
    ],
    founderQuote: {
      text: "Brandयात्रा didn't just buy clicks—they rebuilt how we explain our product on the landing page. Our sales calendar stayed full all quarter.",
      author: "Aakash Verma",
      title: "Founder & CEO, B2B SaaS Client",
    },
  },
  {
    id: "ecolife",
    client: "Sustainable Home & DTC Brand",
    industry: "E-Commerce / Consumer Goods",
    timeline: "120-Day Sprint",
    summary: "Scaled monthly store revenue from ₹6.2L to ₹38.4L while lifting blended ROAS to 3.8x.",
    challenge:
      "Stagnant Meta carousel campaigns with single-item carts (₹680 AOV) and a 7.8% repeat customer rate.",
    solution:
      "Built a weekly creator UGC hook testing pipeline, added tiered checkout bundles, and automated WhatsApp reorder flows.",
    before: {
      label: "Before Brandयात्रा",
      metrics: [
        { name: "Monthly Revenue", value: "₹6.2L", note: "Flat across Q1" },
        { name: "Blended ROAS", value: "1.6x", note: "Near break-even" },
        { name: "Repeat Orders", value: "7.8%", note: "No retention flow" },
        { name: "Average Order", value: "₹680", note: "Single-SKU baskets" },
      ],
    },
    after: {
      label: "After 120 Days",
      metrics: [
        { name: "Monthly Revenue", value: "₹38.4L", note: "6.1x top-line growth" },
        { name: "Blended ROAS", value: "3.8x", note: "Profitable at scale" },
        { name: "Repeat Orders", value: "29.4%", note: "3.7x repeat lift" },
        { name: "Average Order", value: "₹1,420", note: "Bundles & upsells" },
      ],
    },
    keyTakeaways: [
      "Tested 120+ UGC hook variations to isolate 3 winners that scaled to ₹15L monthly spend.",
      "Introduced bundle tiers at checkout, raising average order value by 108%.",
      "Deployed automated WhatsApp replenishment reminders at 18% CTR.",
    ],
    founderQuote: {
      text: "Their focus on average order value, creative testing speed, and repeat purchases made the paid spend actually profitable.",
      author: "Meera Nambiar",
      title: "Co-Founder, Sustainable DTC Brand",
    },
  },
  {
    id: "fitpulse",
    client: "Consumer Fitness Mobile App",
    industry: "Health & Fitness / Mobile App",
    timeline: "60-Day Sprint",
    summary: "Moved store ranking from #42 to #4 in category and lowered cost per install by 71%.",
    challenge:
      "Expensive Apple Search Ads (₹145 CPI), weak store listing visuals, and steep day-7 user drop-off.",
    solution:
      "Rewrote store screenshots and Hindi/English metadata, and partnered with micro-creators for a 30-day workout challenge.",
    before: {
      label: "Before Brandयात्रा",
      metrics: [
        { name: "Cost Per Install", value: "₹145", note: "Above target CAC" },
        { name: "Category Rank", value: "#42", note: "Health & Fitness" },
        { name: "Monthly Active", value: "14,000", note: "High day-7 churn" },
        { name: "Store Rating", value: "3.6 / 5.0", note: "Onboarding friction" },
      ],
    },
    after: {
      label: "After 60 Days",
      metrics: [
        { name: "Cost Per Install", value: "₹42", note: "71% lower CPI" },
        { name: "Category Rank", value: "#4", note: "Top 5 organic rank" },
        { name: "Monthly Active", value: "88,000", note: "6.2x active users" },
        { name: "Store Rating", value: "4.7 / 5.0", note: "5,000+ new reviews" },
      ],
    },
    keyTakeaways: [
      "Bilingual Hindi/English ASO keywords doubled organic store impressions in 3 weeks.",
      "Creator challenge drove 1,400+ user clips and 3.2M organic Reels views.",
      "Streamlined first-session onboarding, lifting day-7 retention by 38%.",
    ],
    founderQuote: {
      text: "They watch every rupee of ad spend like owners. Weekly reporting and fast creative pivots made the difference.",
      author: "Rohit Sen",
      title: "Growth Lead, Consumer Health App",
    },
  },
];

const BeforeAfterShowcase = () => {
  const [selectedCase, setSelectedCase] = useState<string>("techstart");
  const [comparisonMode, setComparisonMode] = useState<"split" | "after-only">("split");

  const currentCase = transformations.find((c) => c.id === selectedCase) || transformations[0];

  return (
    <section id="before-after" className="py-20 sm:py-28 border-b border-border bg-card/25">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">03 · Audited Turnarounds</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Baseline vs. 90-day{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                execution
              </span>
              .
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Compare starting bottlenecks against post-sprint numbers across B2B SaaS, D2C e-commerce, and mobile apps.
          </p>
        </motion.div>

        {/* Spring Selector + Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {transformations.map((item) => {
              const isActive = item.id === selectedCase;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedCase(item.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? "text-background border-foreground"
                      : "bg-card text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="before-after-client-tab"
                      className="absolute inset-0 rounded-lg bg-foreground"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <Building2 className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{item.client}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-border bg-card w-fit text-xs font-medium">
            {(["split", "after-only"] as const).map((mode) => {
              const active = comparisonMode === mode;
              return (
                <button
                  key={mode}
                  onClick={() => setComparisonMode(mode)}
                  className={`relative px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                    active ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="before-after-mode-tab"
                      className="absolute inset-0 rounded-md bg-muted"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">
                    {mode === "split" ? "Side-by-Side" : "After Only"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Frame */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCase.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg"
          >
            <div className="p-6 sm:p-8 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-primary" />
                    {currentCase.industry}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    {currentCase.timeline}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground">
                  {currentCase.summary}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div
                className={`grid gap-6 ${
                  comparisonMode === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {comparisonMode === "split" && (
                  <div className="rounded-xl border border-border bg-muted/35 p-5 sm:p-6 space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-border">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        <XCircle className="w-4 h-4 text-rose-500" />
                        {currentCase.before.label}
                      </span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-500 border border-rose-500/20">
                        Baseline
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5">
                      {currentCase.before.metrics.map((metric) => (
                        <div key={metric.name} className="p-3.5 rounded-lg border border-border bg-card">
                          <p className="text-[11px] text-muted-foreground">{metric.name}</p>
                          <p className="font-mono text-xl sm:text-2xl font-bold text-foreground/75 line-through decoration-rose-500/60 tabular-nums mt-1">
                            {metric.value}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-1">{metric.note}</p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-muted-foreground pt-2 border-t border-border leading-relaxed">
                      <strong className="text-foreground font-semibold">Bottleneck: </strong>
                      {currentCase.challenge}
                    </p>
                  </div>
                )}

                <div className="rounded-xl border border-primary/45 bg-primary/[0.05] p-5 sm:p-6 space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {currentCase.after.label}
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                      Post-Sprint
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    {currentCase.after.metrics.map((metric) => (
                      <div key={metric.name} className="p-3.5 rounded-lg border border-border bg-card">
                        <p className="text-[11px] text-muted-foreground">{metric.name}</p>
                        <p className="font-mono text-xl sm:text-2xl font-bold text-foreground tabular-nums mt-1">
                          {metric.value}
                        </p>
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>{metric.note}</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-muted-foreground pt-2 border-t border-border leading-relaxed">
                    <strong className="text-foreground font-semibold">Execution: </strong>
                    {currentCase.solution}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
                {currentCase.keyTakeaways.map((takeaway, i) => (
                  <div
                    key={takeaway}
                    className="p-4 rounded-xl border border-border bg-muted/30 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-primary mt-0.5">
                      0{i + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-foreground/90 leading-snug">{takeaway}</p>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl border border-border bg-muted/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-foreground font-medium">
                    “{currentCase.founderQuote.text}”
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">{currentCase.founderQuote.author}</span>{" "}
                    — {currentCase.founderQuote.title}
                  </p>
                </div>
                <Button
                  onClick={() => {
                    const contact = document.getElementById("contact");
                    contact?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-studio-primary rounded-xl px-5 h-10 text-xs flex-shrink-0"
                >
                  <span>Audit My Funnel</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BeforeAfterShowcase;

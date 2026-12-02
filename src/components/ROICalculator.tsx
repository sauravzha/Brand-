import { useState, useMemo, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, TrendingUp, PieChart } from "lucide-react";
import { Button } from "./ui/button";
import TiltCard3D from "./ui/TiltCard3D";
import AnimatedNumber from "./ui/AnimatedNumber";

const GrowthBars3D = lazy(() => import("./3d/GrowthBars3D"));

interface IndustryProfile {
  id: string;
  label: string;
  cpc: number;
  ctr: number;
  cvr: number;
  aov: number;
  roasRange: string;
  channels: { name: string; pct: number }[];
}

const industries: Record<string, IndustryProfile> = {
  dtc: {
    id: "dtc",
    label: "D2C & E-Commerce",
    cpc: 8,
    ctr: 2.2,
    cvr: 3.2,
    aov: 1400,
    roasRange: "3.2x – 4.5x",
    channels: [
      { name: "Meta Ads", pct: 60 },
      { name: "Google Shopping", pct: 25 },
      { name: "Creator UGC", pct: 15 },
    ],
  },
  b2b: {
    id: "b2b",
    label: "B2B & SaaS",
    cpc: 35,
    ctr: 3.5,
    cvr: 4.8,
    aov: 25000,
    roasRange: "4.0x – 6.5x",
    channels: [
      { name: "Google Search", pct: 50 },
      { name: "LinkedIn Ads", pct: 35 },
      { name: "Retargeting", pct: 15 },
    ],
  },
  services: {
    id: "services",
    label: "Consulting & Agencies",
    cpc: 22,
    ctr: 2.8,
    cvr: 5.5,
    aov: 35000,
    roasRange: "3.5x – 5.0x",
    channels: [
      { name: "Google Search", pct: 45 },
      { name: "Meta Lead Ads", pct: 35 },
      { name: "Outreach & CRM", pct: 20 },
    ],
  },
  local: {
    id: "local",
    label: "Clinics & Local",
    cpc: 14,
    ctr: 3.8,
    cvr: 6.2,
    aov: 4500,
    roasRange: "3.0x – 4.2x",
    channels: [
      { name: "Local Search & Maps", pct: 50 },
      { name: "Meta Geotargeting", pct: 50 },
    ],
  },
};

const budgetPresets = [30000, 75000, 150000, 300000, 500000];

const formatINR = (val: number): string =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);

const ROICalculator = () => {
  const [budget, setBudget] = useState<number>(75000);
  const [selectedIndustry, setSelectedIndustry] = useState<string>("dtc");

  const industry = industries[selectedIndustry] || industries.dtc;

  const calculations = useMemo(() => {
    const estimatedClicks = Math.round(budget / industry.cpc);
    const estimatedImpressions = Math.round(estimatedClicks / (industry.ctr / 100));
    const conversions = Math.max(1, Math.round(estimatedClicks * (industry.cvr / 100)));
    const estimatedRevenue = conversions * industry.aov;
    const cpa = Math.round(budget / conversions);
    const calculatedRoas = Number((estimatedRevenue / budget).toFixed(1));

    // Normalized heights (0.4 to 2.5) for live 3D WebGL bar topology
    const spendScale = 0.45 + (budget / 1000000) * 1.1;
    const trafficScale = Math.min(2.2, 0.55 + (estimatedClicks / 60000) * 1.6);
    const conversionScale = Math.min(2.3, 0.7 + (conversions / 2000) * 1.5);
    const revenueScale = Math.min(2.6, Math.max(0.9, spendScale * (calculatedRoas / 3.2)));

    return {
      impressions: estimatedImpressions,
      clicks: estimatedClicks,
      conversions,
      revenue: estimatedRevenue,
      cpa,
      roas: calculatedRoas,
      barHeights: [spendScale, trafficScale, conversionScale, revenueScale],
    };
  }, [budget, industry]);

  return (
    <section id="roi-calculator" className="py-20 sm:py-28 border-b border-border bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">06 · 3D Unit Economics Model</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Model expected{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                payback
              </span>{" "}
              before spending a rupee.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Calibrated from historical Indian ad-account benchmarks across CPC, CTR, and landing page conversion rates.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-6">
            <TiltCard3D tiltStrength={3.5} className="p-6 sm:p-8 space-y-7">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    1. Business Vertical
                  </label>
                  <span className="font-mono text-[11px] text-primary">
                    Benchmark ~ {industry.roasRange}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {Object.values(industries).map((item) => {
                    const isSelected = item.id === selectedIndustry;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIndustry(item.id)}
                        className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                          isSelected
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-muted/30 text-muted-foreground hover:text-foreground hover:border-foreground/25"
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-bold text-foreground truncate">
                          {item.label}
                        </div>
                        <div className="font-mono text-[11px] text-muted-foreground mt-0.5 tabular-nums">
                          Avg CPC ₹{item.cpc} · CVR {item.cvr}%
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 pt-5 border-t border-border">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="roi-budget-slider"
                    className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    2. Monthly Ad Spend
                  </label>
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                    {formatINR(budget)}
                  </span>
                </div>

                <input
                  id="roi-budget-slider"
                  type="range"
                  min={20000}
                  max={1000000}
                  step={5000}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                />

                <div className="flex flex-wrap gap-2">
                  {budgetPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBudget(preset)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                        budget === preset
                          ? "bg-foreground text-background border-foreground"
                          : "bg-card text-muted-foreground border-border hover:text-foreground"
                      }`}
                    >
                      {preset >= 100000 ? `₹${preset / 100000}L` : `₹${preset / 1000}k`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spend Split Breakdown */}
              <div className="pt-5 border-t border-border space-y-3">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <PieChart className="w-3.5 h-3.5 text-primary" />
                  <span>Recommended Budget Allocation</span>
                </div>
                <div className="space-y-2.5">
                  {industry.channels.map((ch) => (
                    <div key={ch.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-foreground font-medium">
                          {ch.name} ({ch.pct}%)
                        </span>
                        <span className="font-mono text-muted-foreground tabular-nums">
                          {formatINR(Math.round((budget * ch.pct) / 100))}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          initial={false}
                          animate={{ width: `${ch.pct}%` }}
                          transition={{ duration: 0.35 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard3D>
          </div>

          {/* Results Column with Live 3D WebGL Bar Topology */}
          <div className="lg:col-span-6">
            <TiltCard3D tiltStrength={3.5} className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    30-Day Projection
                  </span>
                  <h3 className="text-lg font-bold font-display text-foreground mt-0.5">
                    Estimated Pipeline & 3D Volume
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                  <TrendingUp className="w-3 h-3" />
                  <span>{calculations.roas.toFixed(1)}x Est. ROAS</span>
                </span>
              </div>

              {/* Live 3D Growth Bars Stage */}
              <div className="h-[175px] w-full rounded-xl border border-border bg-gradient-to-b from-muted/50 to-background/80 relative overflow-hidden">
                <Suspense fallback={<div className="w-full h-full" />}>
                  <GrowthBars3D
                    values={calculations.barHeights}
                    labels={["Spend", "Clicks", "Orders", "Revenue"]}
                  />
                </Suspense>
                <div className="absolute bottom-2 inset-x-3 flex items-center justify-between font-mono text-[10px] text-muted-foreground pointer-events-none">
                  <span>Spend</span>
                  <span>Traffic</span>
                  <span className="text-primary">Conversions</span>
                  <span className="text-emerald-500">Revenue</span>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-primary/35 bg-primary/[0.05] space-y-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
                  Projected Gross Revenue / Pipeline
                </span>
                <div className="font-mono text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                  <AnimatedNumber value={calculations.revenue} prefix="₹" duration={450} />
                </div>
                <p className="text-xs text-muted-foreground">
                  Assuming benchmark transaction value of {formatINR(industry.aov)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-border bg-muted/30">
                  <span className="text-xs text-muted-foreground block">Est. Impressions</span>
                  <span className="font-mono text-lg sm:text-xl font-bold text-foreground tabular-nums mt-0.5 block">
                    <AnimatedNumber value={calculations.impressions} duration={450} />
                  </span>
                </div>
                <div className="p-3.5 rounded-xl border border-border bg-muted/30">
                  <span className="text-xs text-muted-foreground block">Qualified Visitors</span>
                  <span className="font-mono text-lg sm:text-xl font-bold text-foreground tabular-nums mt-0.5 block">
                    <AnimatedNumber value={calculations.clicks} duration={450} />
                  </span>
                </div>
                <div className="p-3.5 rounded-xl border border-border bg-muted/30">
                  <span className="text-xs text-muted-foreground block">Orders / Leads</span>
                  <span className="font-mono text-lg sm:text-xl font-bold text-foreground tabular-nums mt-0.5 block">
                    <AnimatedNumber value={calculations.conversions} duration={450} />
                  </span>
                </div>
                <div className="p-3.5 rounded-xl border border-border bg-muted/30">
                  <span className="text-xs text-muted-foreground block">Est. CPA / CPL</span>
                  <span className="font-mono text-lg sm:text-xl font-bold text-primary tabular-nums mt-0.5 block">
                    <AnimatedNumber value={calculations.cpa} prefix="₹" duration={450} />
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <Button
                  onClick={() => {
                    const contact = document.getElementById("contact");
                    contact?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full btn-studio-primary h-12 rounded-xl text-sm"
                >
                  <span>Build a Media Plan for {formatINR(budget)}</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Directional forecast based on vertical medians · Custom audit included</span>
                </p>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;

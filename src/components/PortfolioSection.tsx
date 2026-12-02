import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import TiltCard3D from "./ui/TiltCard3D";

const portfolioItems = [
  {
    brand: "B2B Productivity SaaS",
    category: "SaaS · Search & CRO",
    sparkPath: "M 4 36 C 24 34, 42 29, 64 23 C 88 17, 108 11, 136 4",
    metrics: [
      { label: "Impressions", value: "2.5M+" },
      { label: "Qualified Clicks", value: "125K+" },
      { label: "Engagement Lift", value: "+340%" },
    ],
    channels: ["Google Search", "LinkedIn Ads", "Landing CRO"],
    description:
      "Rebuilt exact-match search groups, shipped an interactive product tour page, and synced offline CRM demos.",
  },
  {
    brand: "Sustainable Home & Care",
    category: "DTC E-Commerce",
    sparkPath: "M 4 35 C 28 32, 48 30, 72 22 C 94 14, 114 10, 136 5",
    metrics: [
      { label: "Impressions", value: "1.8M+" },
      { label: "Store Visits", value: "95K+" },
      { label: "Engagement Lift", value: "+280%" },
    ],
    channels: ["Meta UGC Ads", "Checkout Bundles", "WhatsApp Flows"],
    description:
      "Weekly UGC hook testing paired with bundle checkout pricing and automated WhatsApp reorder sequences.",
  },
  {
    brand: "Consumer Fitness App",
    category: "Health Tech · Mobile",
    sparkPath: "M 4 37 C 26 35, 46 27, 68 20 C 90 12, 112 7, 136 3",
    metrics: [
      { label: "Impressions", value: "3.2M+" },
      { label: "Ad Clicks", value: "180K+" },
      { label: "Engagement Lift", value: "+420%" },
    ],
    channels: ["YouTube Video", "Micro-Creators", "Bilingual ASO"],
    description:
      "Localized Hindi/English store optimization and a 30-day creator challenge that lowered install cost by 71%.",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-20 sm:py-28 border-b border-border bg-card/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">05 · Selected Work</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Campaigns built on{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                audited
              </span>{" "}
              account numbers.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Three recent client sprints across B2B software, D2C retail, and mobile consumer apps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {portfolioItems.map((item, idx) => (
            <motion.div
              key={item.brand}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <TiltCard3D tiltStrength={5.5} className="p-6 sm:p-7 h-full">
                <div className="flex flex-col justify-between h-full space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                          Case 0{idx + 1} · {item.category}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground mt-1">
                          {item.brand}
                        </h3>
                      </div>

                      {/* Mini Growth Trajectory Curve */}
                      <div className="px-2.5 py-1.5 rounded-lg border border-border bg-muted/40 flex-shrink-0">
                        <svg width="72" height="22" viewBox="0 0 140 40" className="overflow-visible">
                          <path
                            d={item.sparkPath}
                            fill="none"
                            stroke="hsl(var(--primary))"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                          <circle cx="136" cy="4" r="4" fill="#10b981" />
                        </svg>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.channels.map((ch) => (
                        <span
                          key={ch}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-border bg-muted/50 text-foreground/85"
                        >
                          {ch}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border divide-y divide-border">
                    {item.metrics.map((m) => (
                      <div key={m.label} className="flex items-center justify-between py-2.5">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          {m.label}
                        </span>
                        <span className="font-mono text-base font-bold text-foreground tabular-nums">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold font-display text-foreground">
              Want to inspect full campaign breakdowns relevant to your category?
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Request a category-matched teardown deck during your initial audit call.
            </p>
          </div>
          <a
            href="#contact"
            className="btn-studio-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm flex-shrink-0"
          >
            <span>Request Case Deck</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;

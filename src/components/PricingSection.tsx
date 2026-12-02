import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Check, ArrowRight } from "lucide-react";
import TiltCard3D from "./ui/TiltCard3D";

const pricingPlans = [
  {
    name: "Essential",
    monthlyPrice: 20000,
    description: "For early-stage businesses establishing an active acquisition baseline.",
    features: [
      "Social Media Management (1 Platform)",
      "12 Posts per month",
      "Technical & On-Page SEO Baseline",
      "Copywriting & Creative Production",
      "Monthly Performance Report",
      "Email Support",
    ],
    cta: "Select Essential",
    popular: false,
  },
  {
    name: "Growth",
    monthlyPrice: 50000,
    description: "For growing brands scaling paid acquisition across Meta, Google, and CRO.",
    features: [
      "Social Media Management (3 Platforms)",
      "20 Posts per month + Reels",
      "Paid Ads Management (Meta & Google)",
      "Technical SEO & Landing Optimization",
      "Creator & UGC Coordination",
      "Funnel & WhatsApp/CRM Follow-Ups",
      "Bi-weekly Strategy Calls",
      "Priority WhatsApp & Slack Access",
    ],
    cta: "Select Growth",
    popular: true,
  },
  {
    name: "Enterprise",
    monthlyPrice: null,
    description: "Full-stack web engineering, media buying, and custom CRM systems.",
    features: [
      "All Social & Paid Channels",
      "Dedicated Creative & Video Sprint Cadence",
      "Full-Funnel Acquisition Campaigns",
      "Custom Web & App Engineering",
      "Weekly Growth Reviews",
      "Dedicated Account Lead",
      "Brand Positioning & Architecture",
      "Custom CRM & AI Integrations",
    ],
    cta: "Request Custom Scope",
    popular: false,
  },
];

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const PricingSection = () => {
  const [billing, setBilling] = useState<"monthly" | "quarterly">("monthly");

  const handleContactClick = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-20 sm:py-28 border-b border-border bg-card/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">09 · Retainer Pricing</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Transparent retainers,{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                zero
              </span>{" "}
              ad-spend markups.
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-border bg-card w-fit text-xs font-semibold">
            {(["monthly", "quarterly"] as const).map((term) => {
              const active = billing === term;
              return (
                <button
                  key={term}
                  onClick={() => setBilling(term)}
                  className={`relative px-3.5 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                    active ? "text-background" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-billing-pill"
                      className="absolute inset-0 rounded-lg bg-foreground"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 capitalize">{term}</span>
                  {term === "quarterly" && (
                    <span className="relative z-10 font-mono text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                      -10%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingPlans.map((plan, idx) => {
            const displayPrice =
              plan.monthlyPrice === null
                ? "Custom"
                : formatPrice(
                    billing === "quarterly" ? Math.round(plan.monthlyPrice * 0.9) : plan.monthlyPrice
                  );

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="h-full"
              >
                <TiltCard3D
                  tiltStrength={5}
                  className={`p-7 sm:p-8 h-full ${
                    plan.popular ? "border-primary/60 shadow-xl" : ""
                  }`}
                >
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h3 className="text-xl font-bold font-display text-foreground">{plan.name}</h3>
                        {plan.popular && (
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-primary/15 text-primary border border-primary/30">
                            Most Selected
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {plan.description}
                      </p>

                      <div className="pb-6 mb-6 border-b border-border flex items-baseline gap-1.5">
                        <span className="font-mono text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                          {displayPrice}
                        </span>
                        {plan.monthlyPrice !== null && (
                          <span className="text-xs text-muted-foreground">/month</span>
                        )}
                      </div>

                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground/85">
                            <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      onClick={handleContactClick}
                      variant={plan.popular ? "default" : "outline"}
                      className={`w-full h-11 rounded-xl text-xs sm:text-sm font-semibold ${
                        plan.popular ? "btn-studio-primary" : "border-border bg-background hover:bg-muted"
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

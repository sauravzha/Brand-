import { motion } from "framer-motion";
import { ShieldCheck, Award, CheckCircle2, Lock, Flame, TrendingUp, Rocket } from "lucide-react";
import AnimatedNumber from "./ui/AnimatedNumber";
import TiltCard3D from "./ui/TiltCard3D";

const impactStats = [
  {
    value: 10,
    prefix: "₹",
    suffix: "Cr+",
    decimals: 0,
    label: "Ad Spend Managed",
    detail: "Meta, Google Search, Shopping, and YouTube campaigns audited weekly.",
    icon: Flame,
  },
  {
    value: 3.8,
    prefix: "",
    suffix: "x",
    decimals: 1,
    label: "Blended ROAS",
    detail: "Measured against real net revenue and unit margins, not gross clicks.",
    icon: TrendingUp,
  },
  {
    value: 150,
    prefix: "",
    suffix: "+",
    decimals: 0,
    label: "Brands Scaled",
    detail: "D2C stores, B2B SaaS teams, and local service businesses across India.",
    icon: Rocket,
  },
  {
    value: 98,
    prefix: "",
    suffix: "%",
    decimals: 0,
    label: "6-Month Retention",
    detail: "Clients stay for results and direct founder-level execution.",
    icon: ShieldCheck,
  },
];

const credentials = [
  { title: "Google Ads Certified", sub: "Search, Shopping & YouTube", icon: Award },
  { title: "Meta Media Buying", sub: "CAPI & Creative Testing", icon: Flame },
  { title: "Shopify Partner", sub: "CRO & Store Architecture", icon: CheckCircle2 },
  { title: "HubSpot & WhatsApp Ops", sub: "Automated Lead Routing", icon: ShieldCheck },
  { title: "100% IP Ownership", sub: "Code, Ad Accounts & Data Yours", icon: Lock },
];

const TrustBadges = () => {
  return (
    <section className="py-16 sm:py-24 border-b border-border bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">01 · Track Record</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-foreground">
              Every rupee tracked from{" "}
              <span className="font-editorial text-primary font-normal text-[1.1em]">
                impression
              </span>{" "}
              to invoice.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Our reporting connects ad spend directly to conversions, CAC, and repeat purchases—with full ownership of every ad account and codebase.
          </p>
        </motion.div>

        {/* 4-column 3D Tilt Metric Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {impactStats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard3D tiltStrength={6} className="p-6 sm:p-7 h-full">
                  <div className="flex flex-col justify-between h-full space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </span>
                      <div className="w-8 h-8 rounded-lg border border-border bg-muted/60 flex items-center justify-center text-primary">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                        <AnimatedNumber
                          value={item.value}
                          prefix={item.prefix}
                          suffix={item.suffix}
                          decimals={item.decimals}
                          formatLocale={false}
                        />
                      </p>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>

        {/* Accreditations Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <motion.div
                key={cred.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-4 rounded-xl border border-border bg-card/60 hover:border-primary/40 transition-colors flex items-start gap-3"
              >
                <Icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold text-foreground">{cred.title}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{cred.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;

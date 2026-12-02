import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import TiltCard3D from "./ui/TiltCard3D";

const StudioOrbital3D = lazy(() => import("./3d/StudioOrbital3D"));

const milestones = [
  {
    step: "01",
    year: "2024",
    title: "Founded in India",
    description:
      "Saurav Jha and Shruti Choudhary started Brandयात्रा to give emerging Indian startups one studio for web engineering, creative production, and paid acquisition.",
  },
  {
    step: "02",
    year: "2024",
    title: "First 50 Campaigns",
    description:
      "Built our core creative and media-buying team, pairing rapid hook testing with strict conversion tracking on Meta and Google Search.",
  },
  {
    step: "03",
    year: "2025",
    title: "Workflow & CRM Automation",
    description:
      "Added WhatsApp API follow-ups, HubSpot pipelines, and custom analytics dashboards so generated leads convert faster without manual chasing.",
  },
  {
    step: "04",
    year: "2026",
    title: "150+ Partner Accounts",
    description:
      "Managing ₹10Cr+ in profitable ad spend across D2C brands, B2B SaaS teams, and regional service businesses across India.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-border bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Thesis + Live 3D Orbital Core */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5 lg:sticky lg:top-28"
          >
            <span className="studio-eyebrow">08 · Studio & Founders</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Built by operators,{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                not
              </span>{" "}
              account layers.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Co-founded by <strong className="text-foreground font-semibold">Saurav Jha</strong> and{" "}
              <strong className="text-foreground font-semibold">Shruti Choudhary</strong>, Brandयात्रा brings engineering, creative direction, and performance media under one roof.
            </p>

            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="h-[190px] w-full relative bg-gradient-to-b from-muted/50 to-background/80 border-b border-border">
                <Suspense fallback={<div className="w-full h-full" />}>
                  <StudioOrbital3D />
                </Suspense>
                <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-border bg-background/80 text-muted-foreground pointer-events-none">
                  Full-Stack Growth Core
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                  Why we built it this way
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Founders usually split budgets across a web freelancer, a social agency, and a media buyer—and lose conversions in the gaps between them. One team owning the full funnel fixes that.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Tilt Timeline Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {milestones.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="h-full"
              >
                <TiltCard3D tiltStrength={6} className="p-6 h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <span className="font-mono text-xs font-bold text-primary">{item.year}</span>
                      <span className="font-mono text-xs text-muted-foreground">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-bold font-display text-foreground">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

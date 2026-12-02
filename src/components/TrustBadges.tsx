import { motion } from "framer-motion";
import { Compass, Layers, Cpu, BarChart3 } from "lucide-react";
import SpotlightCard from "./aceternity/SpotlightCard";
import BorderBeam from "./magicui/BorderBeam";

const pillars = [
  {
    number: "01",
    title: "Strategy Before Execution",
    description:
      "Every website, campaign, and creative direction starts with clear audience research, positioning, and a defined business objective—never guesswork.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Design With Purpose",
    description:
      "Visual craft exists to make your brand clear and memorable. Clean typography, intentional layouts, and responsive interfaces guide visitors toward action.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Technology That Performs",
    description:
      "Modern frontends, clean technical SEO structure, and connected automation tools keep your digital presence fast, accessible, and easy to scale.",
    icon: Cpu,
  },
  {
    number: "04",
    title: "Growth That Can Be Measured",
    description:
      "Analytics, conversion events, and search visibility tracking are wired into every project so you always know what is working and why.",
    icon: BarChart3,
  },
];

const TrustBadges = () => {
  return (
    <section
      id="why-choose-us"
      className="py-20 sm:py-28 border-b border-border bg-card/20 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Central Statement */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-14"
        >
          <span className="studio-eyebrow justify-center">Why Brandयात्रा</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
            More Than a Service Provider. Your Digital{" "}
            <span className="font-editorial text-primary font-normal text-[1.08em]">
              Growth
            </span>{" "}
            Partner.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Disconnected vendors build fragmented brands. We unite design, web engineering, search visibility, and automation inside one cohesive team.
          </p>
        </motion.div>

        {/* Four Value Pillars with Aceternity Spotlight Cards + Magic UI Border Accent */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={
                    idx % 2 === 0
                      ? "rgba(124, 108, 255, 0.16)"
                      : "rgba(34, 211, 238, 0.14)"
                  }
                  className="p-6 sm:p-7 h-full flex flex-col justify-between relative"
                >
                  {idx === 0 && <BorderBeam size={160} duration={12} />}
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl border border-border bg-muted/70 flex items-center justify-center text-primary">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {pillar.number}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold font-display text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;

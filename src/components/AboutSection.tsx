import { motion } from "framer-motion";
import SpotlightCard from "./aceternity/SpotlightCard";

const studioFocus = [
  {
    step: "01",
    title: "Founded by Operators",
    description:
      "Started by Saurav Jha and Shruti Choudhary to give modern businesses one creative and technical team across web engineering, brand identity, and marketing.",
  },
  {
    step: "02",
    title: "Unified Execution",
    description:
      "Instead of handoffs between separate design freelancers, web agencies, and ad managers, our studio builds your storefront, tracking, and campaigns together.",
  },
  {
    step: "03",
    title: "Full Client Ownership",
    description:
      "Every domain, codebase, ad account, analytics property, and brand asset remains owned directly by your company.",
  },
  {
    step: "04",
    title: "Built for Long-Term Clarity",
    description:
      "Clean code, structured search architecture, and transparent reporting so your digital presence keeps compounding after launch.",
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-border bg-card/20 overflow-hidden"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5 lg:sticky lg:top-28"
          >
            <span className="studio-eyebrow">About Brandयात्रा</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Design craft meets{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                technical
              </span>{" "}
              execution.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Co-founded by <strong className="text-foreground font-semibold">Saurav Jha</strong> and{" "}
              <strong className="text-foreground font-semibold">Shruti Choudhary</strong>, Brandयात्रा helps businesses turn fragmented online channels into one cohesive digital growth engine.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              From responsive websites and search optimization to brand identity, campaigns, and automation workflows, every piece is built to work together.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {studioFocus.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="h-full"
              >
                <SpotlightCard className="p-6 h-full space-y-3">
                  <span className="font-mono text-xs font-bold text-secondary block">
                    {item.step}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-display text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

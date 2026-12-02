import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Magnet from "./reactbits/Magnet";
import Spotlight from "./aceternity/Spotlight";

const FinalCTASection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-20 sm:py-28 border-b border-border overflow-hidden bg-card/30">
      <Spotlight className="-top-28 left-1/4 opacity-60" fill="#7C6CFF" />

      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-6"
        >
          <span className="studio-eyebrow justify-center">Ready to Start</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-foreground">
            Your Next Growth Story Starts{" "}
            <span className="font-editorial text-primary font-normal text-[1.08em]">
              Here
            </span>
            .
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Share what you are building and let us shape the website, search strategy, marketing, and automation around it.
          </p>
          <div className="pt-2">
            <Magnet padding={40} magnetStrength={4}>
              <button
                onClick={scrollToContact}
                className="btn-studio-primary px-8 h-12 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Let's Talk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Magnet>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;

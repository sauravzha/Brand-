import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Layers,
  Code2,
  Rocket,
  TrendingUp,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import SpotlightCard from "./aceternity/SpotlightCard";
import BorderBeam from "./magicui/BorderBeam";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    number: "01",
    title: "Discover",
    summary: "We understand your business, audience, challenges and objectives.",
    detail:
      "We start with a focused discovery conversation and review of your existing website, search footprint, and brand positioning so every decision has clear context.",
    outputs: [
      "Audience & offer clarity notes",
      "Website & search baseline audit",
      "Defined scope & project goals",
    ],
    collaboration: "1–2 discovery sessions with founders",
    icon: Compass,
  },
  {
    number: "02",
    title: "Strategise",
    summary:
      "We identify the right combination of design, development and marketing solutions.",
    detail:
      "Instead of forcing a one-size template, we map out exact page architecture, keyword structure, campaign channels, and automation connections.",
    outputs: [
      "Sitemap & user flow blueprint",
      "Channel & SEO keyword roadmap",
      "System & CRM integration plan",
    ],
    collaboration: "Shared roadmap sign-off",
    icon: Layers,
  },
  {
    number: "03",
    title: "Create",
    summary: "We design, develop and implement your digital solution.",
    detail:
      "Our in-house design and engineering team builds responsive interfaces, visual brand assets, search structures, and connected workflows side by side.",
    outputs: [
      "Custom UI/UX & brand visuals",
      "Production frontend & backend code",
      "Analytics & workflow wiring",
    ],
    collaboration: "Weekly milestone previews",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch",
    summary: "We test, refine and launch the project.",
    detail:
      "Before going live, every form, responsive breakpoint, metadata tag, tracking event, and automation hook is tested across desktop and mobile.",
    outputs: [
      "Cross-device responsive QA",
      "Metadata, sitemap & tracking check",
      "Clean production deployment",
    ],
    collaboration: "Pre-launch walkthrough & handover",
    icon: Rocket,
  },
  {
    number: "05",
    title: "Optimise",
    summary:
      "We monitor performance and identify opportunities for continuous improvement.",
    detail:
      "Post-launch, we inspect real visitor behavior, search console data, and campaign engagement to refine messaging, layouts, and conversion paths.",
    outputs: [
      "Search & conversion review",
      "Creative & landing iterations",
      "Ongoing growth recommendations",
    ],
    collaboration: "Ongoing sprint reviews",
    icon: TrendingUp,
  },
];

const ProcessSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              end: "center 55%",
              scrub: 0.6,
            },
          }
        );
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      const nodes = section.querySelectorAll<HTMLElement>("[data-process-node]");
      gsap.fromTo(
        nodes,
        { opacity: 0.4, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const activeStep = processSteps[activeIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-20 sm:py-28 border-b border-border bg-background relative overflow-hidden"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">Our Process</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              From First Conversation to Digital{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                Growth
              </span>
              .
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Five structured phases taking you from initial alignment to measurable launch and iteration. Select any stage to inspect deliverables.
          </p>
        </div>

        {/* Desktop: Interactive Horizontal Timeline Rail + Deep Active Phase Stage */}
        <div className="hidden lg:block space-y-8">
          <div className="relative pt-2">
            {/* Connecting Progress Track */}
            <div
              aria-hidden="true"
              className="absolute top-[27px] left-[10%] right-[10%] h-[2px] bg-border"
            >
              <div
                ref={desktopLineRef}
                className="h-full w-full origin-left bg-gradient-to-r from-primary to-secondary"
              />
            </div>

            <div className="grid grid-cols-5 gap-4">
              {processSteps.map((step, idx) => {
                const Icon = step.icon;
                const isSelected = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    data-process-node
                    onClick={() => setActiveIndex(idx)}
                    className="group relative flex flex-col items-start text-left space-y-4 cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`relative z-10 w-12 h-12 rounded-full border flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                        isSelected
                          ? "border-primary bg-primary text-white shadow-[0_0_24px_rgba(124,108,255,0.45)] scale-105"
                          : isPast
                            ? "border-secondary/60 bg-card text-secondary"
                            : "border-border bg-card text-muted-foreground group-hover:border-primary/50 group-hover:text-foreground"
                      }`}
                    >
                      {step.number}
                    </div>

                    <div
                      className={`w-full rounded-2xl border p-4 transition-all duration-250 ${
                        isSelected
                          ? "border-primary/55 bg-card shadow-lg"
                          : "border-border bg-card/55 hover:border-primary/35 hover:bg-card"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <h3 className="text-base font-bold font-display text-foreground">
                          {step.title}
                        </h3>
                        <Icon
                          className={`w-4 h-4 ${
                            isSelected ? "text-primary" : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {step.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Active Phase Spotlight Panel */}
          <SpotlightCard className="p-8 relative studio-blueprint-panel">
            <BorderBeam size={220} duration={14} />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-12 gap-8 items-center"
              >
                <div className="col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl border border-primary/40 bg-primary/15 flex items-center justify-center text-primary">
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-secondary block">
                        Stage {activeStep.number} of 05 · {activeStep.collaboration}
                      </span>
                      <h3 className="text-2xl font-extrabold font-display text-foreground">
                        {activeStep.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                    {activeStep.detail}
                  </p>
                </div>

                <div className="col-span-5 space-y-4">
                  <div className="p-5 rounded-2xl border border-border bg-card/90 space-y-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-primary block">
                      Key Phase Outputs
                    </span>
                    <ul className="space-y-2">
                      {activeStep.outputs.map((out) => (
                        <li key={out} className="flex items-center gap-2.5 text-xs sm:text-sm text-foreground/90">
                          <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) => (prev - 1 + processSteps.length) % processSteps.length)
                        }
                        aria-label="Previous process stage"
                        className="w-9 h-9 rounded-lg border border-border bg-card hover:border-primary/45 flex items-center justify-center text-foreground transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex((prev) => (prev + 1) % processSteps.length)}
                        aria-label="Next process stage"
                        className="w-9 h-9 rounded-lg border border-border bg-card hover:border-primary/45 flex items-center justify-center text-foreground transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="font-mono text-xs text-muted-foreground">
                      {activeStep.number} / 05
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>

        {/* Tablet & Mobile Vertical Timeline */}
        <div className="lg:hidden relative pl-10 space-y-6">
          <div aria-hidden="true" className="absolute left-[19px] top-3 bottom-3 w-[2px] bg-border">
            <div
              ref={mobileLineRef}
              className="w-full h-full origin-top bg-gradient-to-b from-primary to-secondary"
            />
          </div>

          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} data-process-node className="relative">
                <div className="absolute -left-10 top-1 w-10 h-10 rounded-full border border-primary/50 bg-card flex items-center justify-center font-mono text-xs font-bold text-primary shadow-sm">
                  {step.number}
                </div>

                <SpotlightCard className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-secondary block">
                        {step.collaboration}
                      </span>
                      <h3 className="text-lg font-bold font-display text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {step.detail}
                  </p>
                  <div className="pt-2 border-t border-border space-y-1.5">
                    {step.outputs.map((out) => (
                      <div key={out} className="flex items-center gap-2 text-xs text-foreground/85">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                        <span>{out}</span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Layers, Code2, Rocket, TrendingUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "We understand your business, audience, challenges and objectives.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "We identify the right combination of design, development and marketing solutions.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Create",
    description: "We design, develop and implement your digital solution.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch",
    description: "We test, refine and launch the project.",
    icon: Rocket,
  },
  {
    number: "05",
    title: "Optimise",
    description:
      "We monitor performance and identify opportunities for continuous improvement.",
    icon: TrendingUp,
  },
];

const ProcessSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Horizontal desktop progress line & staggered step illumination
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
              end: "bottom 75%",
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
              end: "bottom 80%",
              scrub: 0.6,
            },
          }
        );
      }

      const cards = section.querySelectorAll<HTMLElement>("[data-process-step]");
      cards.forEach((card, index) => {
        const badge = card.querySelector<HTMLElement>("[data-step-badge]");
        gsap.fromTo(
          card,
          { opacity: 0.35, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            delay: index * 0.05,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              toggleActions: "play none none reverse",
              onEnter: () => badge?.classList.add("border-primary", "bg-primary", "text-white"),
              onLeaveBack: () =>
                badge?.classList.remove("border-primary", "bg-primary", "text-white"),
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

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
            Five deliberate phases taking you from initial alignment to measurable execution and iteration.
          </p>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative pt-4">
          {/* Connecting Base & Active Track */}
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
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  data-process-step
                  className="relative flex flex-col items-start space-y-5"
                >
                  {/* Step Node */}
                  <div
                    data-step-badge
                    className="relative z-10 w-12 h-12 rounded-full border border-border bg-card flex items-center justify-center font-mono text-xs font-bold text-foreground transition-colors duration-300 shadow-sm"
                  >
                    {step.number}
                  </div>

                  {/* Step Card */}
                  <div className="w-full flex-1 rounded-2xl border border-border bg-card/80 p-5 space-y-3 hover:border-primary/45 transition-colors">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold font-display text-foreground">
                        {step.title}
                      </h3>
                      <Icon className="w-4 h-4 text-secondary flex-shrink-0" />
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tablet / Mobile Vertical Timeline */}
        <div className="lg:hidden relative pl-10 space-y-6">
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-3 bottom-3 w-[2px] bg-border"
          >
            <div
              ref={mobileLineRef}
              className="w-full h-full origin-top bg-gradient-to-b from-primary to-secondary"
            />
          </div>

          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} data-process-step className="relative">
                <div
                  data-step-badge
                  className="absolute -left-10 top-1 w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center font-mono text-xs font-bold text-foreground transition-colors duration-300"
                >
                  {step.number}
                </div>

                <div className="rounded-2xl border border-border bg-card/85 p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold font-display text-foreground">
                      {step.title}
                    </h3>
                    <Icon className="w-4 h-4 text-secondary flex-shrink-0" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

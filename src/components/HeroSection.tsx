import { lazy, Suspense, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import SplitText from "./reactbits/SplitText";
import Magnet from "./reactbits/Magnet";
import ShinyText from "./reactbits/ShinyText";
import Spotlight from "./aceternity/Spotlight";

gsap.registerPlugin(ScrollTrigger);

const GrowthEngine3D = lazy(() => import("./3d/GrowthEngine3D"));

const ecosystemLegend = [
  { label: "Web & Mobile Screens", color: "bg-[#38bdf8]" },
  { label: "SEO & Search", color: "bg-[#22d3ee]" },
  { label: "AI Workflows", color: "bg-[#8b7cff]" },
  { label: "Drag to Rotate 3D", color: "bg-foreground/70" },
];

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const copyColRef = useRef<HTMLDivElement>(null);
  const visualColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (copyColRef.current) {
        gsap.fromTo(
          copyColRef.current.querySelectorAll("[data-hero-stagger]"),
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            delay: 0.25,
            ease: "power3.out",
          }
        );
      }

      if (visualColRef.current) {
        gsap.fromTo(
          visualColRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.85, delay: 0.2, ease: "power2.out" }
        );

        gsap.to(visualColRef.current, {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[90vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 border-b border-border overflow-hidden bg-background"
    >
      {/* Aceternity-inspired Spotlights & Atmospheric Depth */}
      <Spotlight className="-top-36 left-0 md:left-40 md:-top-24" fill="#7C6CFF" />
      <Spotlight className="top-12 right-0 md:-right-24 opacity-70" fill="#22D3EE" />
      <div className="absolute inset-0 studio-grid-bg opacity-30 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 68% 30%, hsl(var(--primary) / 0.14), transparent 72%)",
        }}
      />

      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Text First */}
          <div ref={copyColRef} className="lg:col-span-6 xl:col-span-6 space-y-7">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border bg-card/80 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <ShinyText
                text="Brandयात्रा · Digital Growth & Creative Tech Studio"
                className="font-mono text-[11px] uppercase tracking-[0.14em]"
              />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-extrabold font-display tracking-tight leading-[1.06] text-foreground">
              <SplitText text="Turn Your Brand Into Its Next Growth Story." />
            </h1>

            <p
              data-hero-stagger
              className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              From high-performance websites to search visibility and brand marketing, we help businesses build a stronger digital presence.
            </p>

            <div data-hero-stagger className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Magnet padding={36} magnetStrength={4}>
                <Button
                  onClick={() => scrollToSection("contact")}
                  size="lg"
                  className="btn-studio-primary w-full sm:w-auto rounded-xl px-7 h-12 text-sm"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Magnet>

              <Button
                onClick={() => scrollToSection("portfolio")}
                variant="outline"
                size="lg"
                className="rounded-xl px-6 h-12 text-sm bg-card/75 backdrop-blur-md border-border hover:border-primary/45 hover:bg-card"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="ml-2 w-4 h-4 text-muted-foreground" />
              </Button>
            </div>
          </div>

          {/* Right Column: Signature 3D Growth Engine */}
          <div ref={visualColRef} className="lg:col-span-6 xl:col-span-6">
            <div className="relative h-[310px] sm:h-[390px] lg:h-[500px] w-full rounded-3xl border border-border/80 bg-card/35 backdrop-blur-sm overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(124,108,255,0.12) 0%, rgba(34,211,238,0.06) 45%, transparent 72%)",
                }}
              />

              <Suspense
                fallback={
                  <div className="h-full w-full flex items-center justify-center font-mono text-xs text-muted-foreground">
                    Initializing 3D Growth Engine...
                  </div>
                }
              >
                <GrowthEngine3D />
              </Suspense>

              {/* Subtle Ecosystem Legend */}
              <div className="pointer-events-none absolute bottom-3.5 inset-x-4 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl border border-border/80 bg-background/80 backdrop-blur-md">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  3D Growth Engine
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {ecosystemLegend.map((item) => (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground/85"
                    >
                      <span className={`w-2 h-2 rounded-full ${item.color}`} />
                      <span>{item.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import { Code2, Search, Compass, Megaphone, Bot, Palette } from "lucide-react";
import Marquee from "./magicui/Marquee";

const capabilities = [
  { name: "Website Development", icon: Code2 },
  { name: "SEO & Search Visibility", icon: Search },
  { name: "Brand Strategy", icon: Compass },
  { name: "Digital Marketing", icon: Megaphone },
  { name: "AI Automation", icon: Bot },
  { name: "Creative Design", icon: Palette },
];

const ClientLogos = () => {
  return (
    <section
      id="capabilities-strip"
      aria-label="Digital Capabilities"
      className="py-8 sm:py-10 border-b border-border bg-card/30 overflow-hidden"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 mb-4 flex items-center justify-between">
        <span className="studio-eyebrow">Core Digital Capabilities</span>
      </div>

      {/* Motion-friendly marquee for standard preference; wraps cleanly on reduced motion */}
      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden motion-reduce:hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-background to-transparent z-10" />

        <Marquee pauseOnHover className="[--duration:34s] [--gap:1.25rem]">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.name}
                className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border bg-card/80 text-foreground"
              >
                <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                  {cap.name}
                </span>
                <span className="w-1 h-1 rounded-full bg-secondary/70 ml-1" />
              </div>
            );
          })}
        </Marquee>
      </div>

      {/* Reduced-motion accessible wrapped strip */}
      <div className="hidden motion-reduce:flex flex-wrap items-center gap-3 container mx-auto px-4 sm:px-6 lg:px-8">
        {capabilities.map((cap) => {
          const Icon = cap.icon;
          return (
            <div
              key={cap.name}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border bg-card text-foreground"
            >
              <Icon className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold">{cap.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ClientLogos;

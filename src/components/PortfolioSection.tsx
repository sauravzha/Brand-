import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SpotlightCard from "./aceternity/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

type PortfolioCategory =
  | "All"
  | "Websites"
  | "Branding"
  | "Digital Marketing"
  | "Creative Design"
  | "Technology / Automation";

interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  badge: "Live Studio Build" | "Studio Concept";
  image: string;
  summary: string;
  scope: string[];
  details: string;
}

const categories: PortfolioCategory[] = [
  "All",
  "Websites",
  "Branding",
  "Digital Marketing",
  "Creative Design",
  "Technology / Automation",
];

const projects: ProjectItem[] = [
  {
    id: "brandyatra-platform",
    title: "Brand Yatra Studio Web Platform",
    category: "Websites",
    badge: "Live Studio Build",
    image: "/dashboard_ui.png",
    summary:
      "Interactive agency web experience pairing React Three Fiber 3D visuals, responsive editorial architecture, and direct enquiry routing.",
    scope: ["React & TypeScript", "Three.js / R3F", "Responsive UI", "SEO Structure"],
    details:
      "Built in-house to showcase our web engineering, interactive 3D capability, and clean navigation flow across desktop, tablet, and mobile devices.",
  },
  {
    id: "mobile-companion-concept",
    title: "Mobile Conversion Storefront",
    category: "Websites",
    badge: "Live Studio Build",
    image: "/mobile_ui.png",
    summary:
      "Thumb-friendly storefront layout designed for fast mobile browsing, clear product hierarchy, and smooth enquiry handoff.",
    scope: ["Mobile-First Layout", "Landing UX", "Speed Optimization", "Clean Typography"],
    details:
      "Designed to solve common mobile drop-off points: readable above-the-fold messaging, fast navigation, and friction-free contact access.",
  },
  {
    id: "brand-identity-system",
    title: "Modular Visual Identity Kit",
    category: "Branding",
    badge: "Studio Concept",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900&h=640&fit=crop",
    summary:
      "Concept brand system uniting typography pairings, color hierarchy, and reusable social templates for emerging consumer brands.",
    scope: ["Brand Positioning", "Visual Guidelines", "Typography Rules", "Logo Architecture"],
    details:
      "A structured identity kit built to keep websites, packaging, and digital campaigns visually consistent as a brand expands across channels.",
  },
  {
    id: "search-paid-campaign",
    title: "Omnichannel Campaign Framework",
    category: "Digital Marketing",
    badge: "Studio Concept",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=640&fit=crop",
    summary:
      "Concept acquisition blueprint aligning Google Search intent keywords, Meta video hooks, and conversion tracking.",
    scope: ["Meta & Google Ads", "Audience Testing", "Landing Alignment", "Analytics Setup"],
    details:
      "Demonstrates how Brand Yatra connects search intent, creative variations, and conversion tracking without disconnected vendor silos.",
  },
  {
    id: "creative-campaign-posters",
    title: "Campaign Creative & Editorial Series",
    category: "Creative Design",
    badge: "Studio Concept",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=900&h=640&fit=crop",
    summary:
      "Concept series of high-contrast social carousels, launch posters, and presentation visuals crafted for digital feeds.",
    scope: ["Social Creatives", "Promotional Posters", "Pitch Decks", "Motion Layouts"],
    details:
      "Focused on strong typographic contrast, clear visual storytelling, and adaptable modular layouts for social and paid media.",
  },
  {
    id: "workflow-crm-bridge",
    title: "Enquiry-to-CRM Workflow System",
    category: "Technology / Automation",
    badge: "Studio Concept",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=640&fit=crop",
    summary:
      "Concept automation architecture connecting website forms, webhook routing, AI qualification, and WhatsApp follow-up triggers.",
    scope: ["API Integrations", "Chatbot Routing", "Workflow Automation", "CRM Sync"],
    details:
      "Designed to eliminate manual spreadsheet copying so inbound project enquiries route cleanly to team alerts and structured records.",
  },
];

const PortfolioSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        section.querySelector("[data-portfolio-header]"),
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="py-20 sm:py-28 border-b border-border bg-card/20 overflow-hidden"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div
          data-portfolio-header
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">Selected Work & Demos</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Work That Brings Ideas to{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                Life
              </span>
              .
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            A look at the digital experiences, creative projects and solutions we build—featuring live studio builds and clearly labelled concept demonstrations.
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter work by category"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                  isActive
                    ? "text-white border-primary"
                    : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    className="absolute inset-0 rounded-lg bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
              >
                <SpotlightCard
                  onClick={() => setActiveProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  className="group h-full flex flex-col cursor-pointer"
                >
                  {/* Image Container with Subtle Zoom & Hover Reveal */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/20 via-card to-secondary/15 border-b border-border">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.opacity = "0";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-background/90 text-foreground border border-border">
                        {project.category}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border ${
                          project.badge === "Live Studio Build"
                            ? "bg-secondary/15 text-secondary border-secondary/35"
                            : "bg-primary/15 text-primary border-primary/35"
                        }`}
                      >
                        {project.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary text-white text-[11px] font-semibold shadow-sm">
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
                      {project.scope.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 rounded bg-muted text-foreground/80 border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Preview Modal */}
      <Dialog open={!!activeProject} onOpenChange={() => setActiveProject(null)}>
        {activeProject && (
          <DialogContent className="max-w-2xl bg-card border-border text-foreground">
            <DialogHeader className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  {activeProject.category}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                  {activeProject.badge}
                </span>
              </div>
              <DialogTitle className="text-2xl font-bold font-display text-foreground">
                {activeProject.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
                {activeProject.details}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 pt-2">
              <div className="rounded-xl overflow-hidden border border-border aspect-[16/9] bg-muted">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-primary" />
                  Deliverables Included
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {activeProject.scope.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm text-foreground/90 p-2 rounded-lg border border-border bg-muted/40"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-border flex justify-end">
                <button
                  onClick={() => {
                    setActiveProject(null);
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-studio-primary px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Build Something Similar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default PortfolioSection;

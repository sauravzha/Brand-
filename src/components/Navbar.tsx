import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "./ui/button";
import { ModeToggle } from "./mode-toggle";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/brandyatra-logo.png";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Home", id: "hero" },
  { label: "Services", id: "services" },
  { label: "Our Process", id: "process" },
  { label: "Work", id: "portfolio" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const headerRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  // GSAP ScrollTrigger transition + theme-aware contrast
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        start: 80,
        end: "max",
        onEnter: () => {
          setIsScrolled(true);
          gsap.fromTo(
            header,
            { y: -4 },
            { y: 0, duration: 0.28, ease: "power2.out" }
          );
        },
        onLeaveBack: () => {
          setIsScrolled(false);
        },
      });
    });

    return () => mm.revert();
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setIsScrolled(window.scrollY > 80);
      }
      if (!isHomePage) return;
      const sections = ["contact", "about", "portfolio", "process", "services", "hero"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    if (!isHomePage) {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        isScrolled
          ? "bg-background/92 border-border shadow-[0_12px_36px_rgba(0,0,0,0.18)]"
          : "bg-background/40 border-transparent"
      }`}
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <img
              src={logo}
              alt="Brandयात्रा Logo"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="text-lg font-extrabold tracking-tight font-display text-foreground">
              Brand<span className="text-primary">यात्रा</span>
            </span>
          </button>

          {/* Desktop Navigation with React Bits Hover Underline */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = isHomePage && activeSection === link.id;
              return (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.id)}
                  className={`group relative px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`pointer-events-none absolute inset-x-3.5 bottom-1 h-[1.5px] origin-left bg-gradient-to-r from-primary to-secondary transition-transform duration-250 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            <ModeToggle />
            <Button
              onClick={() => scrollToSection("contact")}
              size="sm"
              className="btn-studio-primary rounded-lg px-4 h-9 text-xs"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <div className="md:hidden">
              <ModeToggle />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="h-9 w-9 border-border bg-card text-foreground hover:bg-muted"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-16 h-[calc(100vh-4rem)] z-40 bg-background/98 backdrop-blur-2xl border-t border-border transition-all duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="flex flex-col justify-between h-full px-6 py-8 overflow-y-auto">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = isHomePage && activeSection === link.id;
              return (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.id)}
                  className={`w-full text-left px-4 py-3.5 text-xl font-semibold rounded-xl transition-colors ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-foreground/80 hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="pt-6 border-t border-border space-y-3">
            <a
              href="https://wa.me/919288419270?text=Hi%20BrandYatra!%20I'd%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3.5 px-4 rounded-xl border border-secondary/35 bg-secondary/10 text-secondary font-semibold text-sm flex items-center justify-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span>Chat on WhatsApp</span>
            </a>

            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full btn-studio-primary py-6 text-sm rounded-xl"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

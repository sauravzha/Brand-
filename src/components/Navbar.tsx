import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { ModeToggle } from "./mode-toggle";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/brandyatra-logo.png";

const navLinks = [
  { label: "Services", id: "services", type: "scroll" },
  { label: "Case Studies", id: "portfolio", type: "scroll" },
  { label: "ROAS Model", id: "roi-calculator", type: "scroll" },
  { label: "Pricing", id: "pricing", type: "scroll" },
  { label: "About", id: "about", type: "scroll" },
  { label: "Blog", path: "/blog", type: "route" },
  { label: "Resources", path: "/resources", type: "route" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);

      if (isHomePage) {
        const sections = ["contact", "pricing", "about", "roi-calculator", "portfolio", "services", "hero"];
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 140) {
              setActiveSection(id);
              break;
            }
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

  const handleNavClick = (link: (typeof navLinks)[0]) => {
    if (link.type === "route" && link.path) {
      navigate(link.path);
      setIsMobileMenuOpen(false);
    } else if (link.id) {
      scrollToSection(link.id);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-[#080B16]/90 backdrop-blur-2xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
          : "bg-[#080B16]/55 backdrop-blur-xl border-b border-white/5"
      }`}
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[76px]">
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <img
              src={logo}
              alt="Brandयात्रा Logo"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="text-lg font-extrabold tracking-tight font-display text-white">
              Brand<span className="text-primary">यात्रा</span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.type === "scroll"
                  ? isHomePage && activeSection === link.id
                  : location.pathname === link.path;

              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-lg transition-colors ${
                    isActive
                      ? "text-white bg-white/10 font-semibold"
                      : "text-white/65 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="https://wa.me/919288419270?text=Hi%20BrandYatra!%20I'd%20like%20to%20discuss%20scaling%20my%20brand."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card hover:border-emerald-500/50 text-xs font-medium text-foreground transition-colors"
              title="Message Brandयात्रा on WhatsApp"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>WhatsApp</span>
            </a>

            <ModeToggle />

            <Button
              onClick={() => scrollToSection("contact")}
              size="sm"
              className="btn-studio-primary rounded-lg px-4 h-9 text-xs"
            >
              <span>Book Audit</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <div className="md:hidden">
              <ModeToggle />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="h-9 w-9"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Hairline Reading / Scroll Progress */}
      <div className="h-[1px] w-full bg-transparent relative">
        <div
          className="h-[1.5px] bg-gradient-to-r from-[#60D8FF] via-[#7C6CFF] to-[#B69CFF] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-16 z-40 bg-background/98 backdrop-blur-xl border-t border-border transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col justify-between h-full px-6 py-8 overflow-y-auto">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive =
                link.type === "scroll"
                  ? isHomePage && activeSection === link.id
                  : location.pathname === link.path;

              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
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
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full text-left px-4 py-3.5 text-xl font-semibold text-foreground/80 hover:text-foreground hover:bg-muted rounded-xl transition-colors"
            >
              Contact
            </button>
          </div>

          <div className="pt-6 border-t border-border space-y-3">
            <a
              href="https://wa.me/919288419270?text=Hi%20BrandYatra!%20I'd%20like%20to%20discuss%20scaling%20my%20brand."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3.5 px-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-sm flex items-center justify-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Chat on WhatsApp</span>
            </a>

            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full btn-studio-primary py-6 text-sm rounded-xl"
            >
              <span>Schedule a Growth Audit</span>
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

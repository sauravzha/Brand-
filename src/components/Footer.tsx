import { Instagram, Mail, ArrowUpRight, MessageSquare } from "lucide-react";
import logo from "@/assets/brandyatra-logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";

const footerLinks = {
  navigation: [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Our Process", href: "#process" },
    { label: "Work", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    { label: "Website Development", href: "#services" },
    { label: "SEO & Search Visibility", href: "#services" },
    { label: "Brand & Digital Marketing", href: "#services" },
    { label: "AI Automation & Integration", href: "#services" },
    { label: "Graphic & Creative Design", href: "#services" },
  ],
  resources: [
    { label: "Blog", to: "/blog" },
    { label: "Resources", to: "/resources" },
    { label: "Careers", to: "/careers" },
    { label: "Privacy Policy", to: "/privacy-policy" },
    { label: "Terms of Service", to: "/terms-and-conditions" },
  ],
};

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollTo = (id: string) => {
    const targetId = id.replace("#", "");
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-background">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14 sm:py-16">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <button
              onClick={() => scrollTo("#hero")}
              className="flex items-center gap-2.5 group text-left"
            >
              <img src={logo} alt="Brandयात्रा Logo" className="h-10 w-10 object-contain" />
              <span className="text-xl font-extrabold font-display tracking-tight text-foreground">
                Brand<span className="text-primary">यात्रा</span>
              </span>
            </button>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Web development, search visibility, brand marketing, creative design, and workflow automation for modern businesses.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://wa.me/919288419270?text=Hi%20BrandYatra!%20I'd%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Direct"
                className="h-9 px-3 rounded-lg border border-border bg-card hover:border-secondary/60 text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-secondary" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://www.instagram.com/brandyatraa?cplk=anFkdWRodnE3ZG95"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-9 w-9 rounded-lg border border-border bg-card hover:border-primary/50 text-muted-foreground hover:text-foreground inline-flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello.brandyatra@gmail.com"
                aria-label="Email BrandYatra"
                className="h-9 w-9 rounded-lg border border-border bg-card hover:border-primary/50 text-muted-foreground hover:text-foreground inline-flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-foreground/80 hover:text-primary transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-foreground/80 hover:text-primary transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Links & Direct */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
              Studio & Legal
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-border space-y-1">
              <a
                href="mailto:hello.brandyatra@gmail.com"
                className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-primary transition-colors"
              >
                <span>hello.brandyatra@gmail.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <p className="text-xs text-muted-foreground font-mono tabular-nums">+91 92884 19270</p>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Brandयात्रा. Founded by Saurav Jha & Shruti Choudhary.</p>
          <p className="font-mono text-[11px]">Digital Growth & Creative Technology Studio</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

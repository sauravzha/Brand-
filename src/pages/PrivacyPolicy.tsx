import { ArrowLeft, Lock, CheckCircle2, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { useEffect } from "react";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-32">
        <div className="max-w-4xl mx-auto space-y-10">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground border border-border bg-card px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="space-y-3">
            <span className="studio-eyebrow">Legal · Privacy Policy</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Privacy <span className="font-editorial text-primary font-normal text-[1.06em]">Policy</span>
            </h1>
            <p className="text-sm text-muted-foreground">
              Last updated: October 27, 2026 · Effective across all Brandयात्रा services.
            </p>
          </div>

          <div className="studio-card p-7 sm:p-11 rounded-2xl space-y-10 leading-relaxed text-foreground/90">
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">01.</span> Introduction & Scope
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Welcome to <strong>Brandयात्रा</strong> ("BrandYatra", "we", "us", or "our"), operated by founders Saurav Jha and Shruti Choudhary, accessible via{" "}
                <a href="https://www.brandyatra.online" className="text-primary hover:underline">
                  brandyatra.online
                </a>
                . We provide website engineering, brand identity, paid performance advertising, social media management, creative production, and workflow automation services.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                This Privacy Policy outlines how we collect, store, and safeguard personal and commercial information in compliance with the Indian Information Technology Act, 2000, the SPDI Rules, 2011, and applicable international privacy standards.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">02.</span> Information We Collect
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                We collect only the information required to evaluate your project, communicate with you, and deliver contracted services:
              </p>
              <div className="space-y-3 pt-1">
                <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-1.5">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground font-display">
                    A. Information You Provide Directly
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Full name, business email address, phone number, company name, website or social URLs, monthly advertising budget, and project requirements submitted through our audit forms or direct messages.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-1.5">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground font-display">
                    B. Client Account & Operational Access
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Delegated partner access to advertising accounts (Meta Business Manager, Google Ads), analytics tools, hosting portals, and product catalogs. We request delegated partner access rather than taking ownership of primary owner logins.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-1.5">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground font-display">
                    C. Technical & Analytics Telemetry
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Browser type, device metadata, visited routes, referral sources, and session identifiers processed through site analytics.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">03.</span> How We Use Your Information
              </h2>
              <ul className="space-y-2.5 pt-1">
                {[
                  "Designing, engineering, and maintaining custom websites and web applications.",
                  "Planning, launching, and optimizing paid advertising campaigns on Meta, Google, and YouTube.",
                  "Setting up CRM routing, WhatsApp Business notifications, and email automation sequences.",
                  "Responding to audit inquiries and delivering weekly performance updates.",
                  "Sending our weekly newsletter when you opt in (with one-click unsubscribe).",
                  "Maintaining site security and meeting applicable legal obligations.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3 p-5 rounded-xl bg-primary/5 border border-primary/25">
              <h2 className="text-lg sm:text-xl font-bold font-display text-foreground flex items-center gap-2.5">
                <Lock className="w-5 h-5 text-primary" />
                <span>Client Data Ownership & Non-Disclosure</span>
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  • <strong className="text-foreground">100% Account Ownership:</strong> All ad accounts, pixel data, custom audiences, domains, and CRM records remain exclusively owned by the client.
                </li>
                <li>
                  • <strong className="text-foreground">Confidentiality:</strong> Margin data, customer lists, and creative IP are kept confidential and are never published without written consent.
                </li>
                <li>
                  • <strong className="text-foreground">No Data Selling:</strong> We never sell, rent, or trade client or visitor data to third parties.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">04.</span> Third-Party Infrastructure
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Depending on your project scope, campaigns and hosting integrate with the following providers under their respective privacy terms:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-muted-foreground">
                <li className="p-3.5 rounded-xl bg-muted/40 border border-border">
                  <strong className="text-foreground">Meta Platforms:</strong> Conversion API, ad delivery, audience retargeting.
                </li>
                <li className="p-3.5 rounded-xl bg-muted/40 border border-border">
                  <strong className="text-foreground">Google LLC (Ads, GA4, YouTube):</strong> Search campaigns and conversion analytics.
                </li>
                <li className="p-3.5 rounded-xl bg-muted/40 border border-border">
                  <strong className="text-foreground">WhatsApp Business API:</strong> Order notifications and lead follow-ups.
                </li>
                <li className="p-3.5 rounded-xl bg-muted/40 border border-border">
                  <strong className="text-foreground">Vercel / Cloudflare:</strong> Web hosting, CDN routing, and TLS encryption.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">05.</span> Cookie Policy
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                We use first-party storage and cookies to remember your theme preference and measure aggregate traffic. You can decline non-essential cookies through the consent banner or configure your browser to block cookies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">06.</span> Your Data Rights
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground pl-4 list-disc">
                <li>Request a copy of the personal data we hold about you.</li>
                <li>Request correction of inaccurate contact or company details.</li>
                <li>Request deletion of inquiry records from our CRM.</li>
                <li>Withdraw consent for marketing correspondence at any time.</li>
              </ul>
            </section>

            <section className="space-y-4 pt-4 border-t border-border">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">07.</span> Privacy Contact
              </h2>
              <div className="p-5 rounded-xl border border-border bg-muted/30 space-y-2">
                <p className="text-sm font-bold text-foreground">Brandयात्रा Studio</p>
                <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>
                    Email:{" "}
                    <a href="mailto:hello.brandyatra@gmail.com" className="text-primary hover:underline">
                      hello.brandyatra@gmail.com
                    </a>
                  </span>
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>India — Remote worldwide</span>
                </p>
                <p className="text-xs text-muted-foreground pt-1">Response window: 24–48 business hours.</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default PrivacyPolicy;

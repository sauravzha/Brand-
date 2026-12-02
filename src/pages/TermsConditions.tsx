import { ArrowLeft, FileCheck, CheckCircle2, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { useEffect } from "react";

const TermsConditions = () => {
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
            <span className="studio-eyebrow">Legal · Service Agreement</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Terms &{" "}
              <span className="font-editorial text-primary font-normal text-[1.06em]">
                Conditions
              </span>
            </h1>
            <p className="text-sm text-muted-foreground">
              Last updated: October 27, 2026 · Governing all client engagements with Brandयात्रा.
            </p>
          </div>

          <div className="studio-card p-7 sm:p-11 rounded-2xl space-y-10 leading-relaxed text-foreground/90">
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">01.</span> Agreement to Terms
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                These Terms and Conditions govern your access to{" "}
                <a href="https://www.brandyatra.online" className="text-primary hover:underline">
                  brandyatra.online
                </a>{" "}
                and any service engagement with <strong>Brandयात्रा</strong> ("BrandYatra", "we", "us", or "our"). By retaining our services or approving a written Statement of Work (SOW), you agree to these terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">02.</span> Scope of Services
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Brandयात्रा delivers services across ten core disciplines:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs sm:text-sm text-foreground/90">
                {[
                  "01. Website Design & Development",
                  "02. Branding & Brand Identity",
                  "03. Social Media Marketing & Management",
                  "04. Influencer Marketing & Collaborations",
                  "05. Paid Advertising & Performance Marketing",
                  "06. Graphic Design & Creative Production",
                  "07. AI Automation & Workflow Automation",
                  "08. AI Integration & Intelligent Solutions",
                  "09. SEO & Search Visibility",
                  "10. Lead Generation & Business Growth",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/40 border border-border"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground pt-1">
                Exact deliverables, milestones, and timelines are documented in your written Proposal or SOW.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">03.</span> Direct Ad Spend & Client Responsibilities
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Clients agree to provide timely feedback, brand guidelines, domain/hosting access, and catalog materials required for execution.
              </p>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/25 space-y-1.5">
                <strong className="text-xs sm:text-sm text-primary font-semibold block">
                  Direct Platform Billing
                </strong>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  All paid media spend (Meta, Google, YouTube, LinkedIn) is billed directly by the respective platform to the client's payment method. Brandयात्रा's retainer covers strategy, media buying, and creative production—we never mark up ad spend.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">04.</span> Payment Terms
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  • <strong className="text-foreground">Project Builds:</strong> Typically invoiced in milestones (50% kickoff deposit, 50% upon QA and launch).
                </li>
                <li>
                  • <strong className="text-foreground">Monthly Retainers:</strong> Invoiced in advance at the start of each 30-day cycle.
                </li>
                <li>
                  • <strong className="text-foreground">Currency:</strong> Billed in INR (or agreed USD/EUR for international accounts) with no hidden fees.
                </li>
              </ul>
            </section>

            <section className="space-y-3 p-5 rounded-xl bg-muted/40 border border-border">
              <h2 className="text-lg sm:text-xl font-bold font-display text-foreground flex items-center gap-2.5">
                <FileCheck className="w-5 h-5 text-emerald-500" />
                <span>05. Intellectual Property Ownership</span>
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  • Upon invoice settlement, the client receives <strong>100% exclusive ownership</strong> of all custom design assets, source code, brand kits, ad copy, and creatives produced under the engagement.
                </li>
                <li>
                  • Brandयात्रा may showcase anonymized performance outcomes and public work unless an explicit white-label or NDA restriction applies.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">06.</span> Confidentiality
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Both parties treat business metrics, customer records, financial margins, and proprietary technical workflows disclosed during the engagement as confidential.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">07.</span> Platform Disclaimers
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Third-party ad platforms (Meta, Google, YouTube) operate dynamic auctions and policies outside our control. While we target strict unit-economics benchmarks, specific auction prices or platform uptime cannot be guaranteed.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">08.</span> Cancellation & Handover
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Monthly retainers may be cancelled by either party with 30 days' written notice before the next billing cycle. Active campaigns and assets are handed over cleanly.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">09.</span> Governing Law
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                These Terms are governed by the laws of India, subject to the jurisdiction of competent courts in India.
              </p>
            </section>

            <section className="space-y-4 pt-4 border-t border-border">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground flex items-center gap-2.5">
                <span className="font-mono text-primary font-bold">10.</span> Contact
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

export default TermsConditions;

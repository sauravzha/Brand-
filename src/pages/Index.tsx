import { lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import StructuredData from "@/components/StructuredData";

// Lazy-loaded below-the-fold sections for optimal initial load
const ClientLogos = lazy(() => import("@/components/ClientLogos"));
const ServicesSection = lazy(() => import("@/components/ServicesSection"));
const TrustBadges = lazy(() => import("@/components/TrustBadges"));
const ProcessSection = lazy(() => import("@/components/ProcessSection"));
const PortfolioSection = lazy(() => import("@/components/PortfolioSection"));
const GrowthEcosystemSection = lazy(() => import("@/components/GrowthEcosystemSection"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const FinalCTASection = lazy(() => import("@/components/FinalCTASection"));

const SectionSpinner = () => (
  <div className="h-32 flex items-center justify-center">
    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/25 selection:text-primary">
      <StructuredData />
      <Navbar />
      <main>
        {/* Section 2: Hero + Signature 3D Growth Engine */}
        <HeroSection />

        <Suspense fallback={<SectionSpinner />}>
          {/* Section 3: Capabilities Marquee Strip */}
          <ClientLogos />

          {/* Section 4: Five Visually Distinct Services */}
          <ServicesSection />

          {/* Section 5: Why Choose Brand Yatra */}
          <TrustBadges />

          {/* Section 6: GSAP ScrollTrigger 5-Step Process Timeline */}
          <ProcessSection />

          {/* Section 7: Selected Work & Clearly Labelled Studio Concepts */}
          <PortfolioSection />

          {/* Section 8: Interactive Growth Ecosystem (Magic UI Animated Beams) */}
          <GrowthEcosystemSection />

          {/* Studio & Founders Overview */}
          <AboutSection />

          {/* Section 9: Contact & Project Enquiry */}
          <ContactSection />

          {/* Section 10: Final CTA */}
          <FinalCTASection />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;

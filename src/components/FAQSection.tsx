import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What services does Brandयात्रा offer?",
    answer:
      "We offer full-stack digital marketing and web services including Instagram & Facebook Ads Management, YouTube Ads, Google Ads (Search & Shopping), Social Media Management, SEO Optimization, Email & WhatsApp Automation, and Brand Strategy. Each engagement is built to grow customer acquisition for startups and modern businesses.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "We offer three clear tiers: Essential (₹20,000/month) for early-stage businesses, Growth (₹50,000/month) for scaling teams, and Enterprise (Custom pricing) for established organizations requiring full-funnel ads and custom engineering. Ad spend is billed directly to your Meta or Google account with zero agency markup.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Initial campaign signal and lead flow typically arrive within 2–3 weeks, with consistent ROAS stabilization by 60–90 days. We share live reporting dashboards and hold bi-weekly review calls so you track every rupee spent.",
  },
  {
    question: "Do you work with startups or only established businesses?",
    answer:
      "We work with both early-stage startups and scaling D2C or B2B teams. Whether you are launching your first offer or scaling past ₹10L/month in revenue, we adapt sprint scope to your budget and unit margins.",
  },
  {
    question: "What makes Brandयात्रा different from traditional agencies?",
    answer:
      "Traditional agencies split your project across disconnected account managers and junior freelancers. At Brandयात्रा, our founders stay involved in strategy, and our in-house engineers, creative editors, and media buyers share one pipeline.",
  },
  {
    question: "Can I customize a package for my specific needs?",
    answer:
      "Yes. We routinely build custom scopes—such as pairing a high-converting landing page build with Google Search and WhatsApp CRM automation—tailored to your targets and timeline.",
  },
  {
    question: "Do you provide transparent reports and live analytics?",
    answer:
      "Yes. Every plan includes monthly reporting, conversion tracking verification, and regular review calls. Growth and Enterprise retainers also include shared Slack/WhatsApp access and live dashboard reporting.",
  },
  {
    question: "What happens if campaign performance drops?",
    answer:
      "We monitor cost per acquisition and creative fatigue weekly. When an ad set cools off, we rotate new creative hooks, tighten negative keywords, and fix landing-page drop-off rather than letting spend burn unchecked.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 sm:py-28 border-b border-border bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <span className="studio-eyebrow">10 · Questions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-foreground">
              Straight answers before we{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                start
              </span>
              .
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Clear terms on retainers, ad ownership, timelines, and weekly reporting.
            </p>
            <div className="pt-2">
              <a
                href="mailto:hello.brandyatra@gmail.com"
                className="btn-studio-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs"
              >
                <span>Email the Founders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="rounded-xl border border-border bg-card px-5 sm:px-6 data-[state=open]:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base font-semibold font-display hover:text-primary py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5 pt-1 border-t border-border">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

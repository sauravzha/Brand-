import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setTimeout(() => {
        setIsSubscribed(true);
        setEmail("");
      }, 450);
    }
  };

  return (
    <section id="newsletter" className="py-16 sm:py-24 border-t border-border bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="studio-card max-w-3xl mx-auto rounded-2xl p-8 sm:p-12 text-center space-y-5">
          <span className="studio-eyebrow justify-center">The Friday Growth Dispatch</span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
            Weekly teardowns on{" "}
            <span className="font-editorial text-primary font-normal text-[1.08em]">
              acquisition
            </span>{" "}
            and retention.
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Practical breakdowns from live Meta, Google Search, and D2C conversion tests—sent once a week.
          </p>

          {isSubscribed ? (
            <div className="pt-2 flex flex-col items-center justify-center space-y-2.5">
              <div className="w-11 h-11 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              </div>
              <h3 className="text-lg font-bold text-foreground font-display">Subscribed</h3>
              <p className="text-xs text-muted-foreground">
                Check your inbox for the Growth Audit checklist.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2"
            >
              <Input
                type="email"
                placeholder="founder@company.com"
                className="h-11 rounded-xl bg-background flex-1 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" className="btn-studio-primary h-11 px-6 rounded-xl text-xs sm:text-sm">
                <span>Subscribe</span>
                <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
              </Button>
            </form>
          )}

          <p className="text-[11px] text-muted-foreground">
            No filler. Unsubscribe in one click anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;

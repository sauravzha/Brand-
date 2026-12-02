import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem("cookieConsent");
    if (!cookieConsent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 left-4 right-4 z-50 pointer-events-none"
        >
          <div className="max-w-3xl mx-auto rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-5 shadow-2xl pointer-events-auto relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center flex-shrink-0">
                <Cookie className="w-5 h-5 text-primary" />
              </div>

              <div className="flex-1 pr-6 sm:pr-0">
                <h3 className="text-sm font-bold font-display text-foreground mb-1">
                  Cookie Preferences
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We use essential cookies to measure site traffic and improve performance. Read our{" "}
                  <Link to="/privacy-policy" className="text-primary underline hover:opacity-80">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button onClick={handleAccept} size="sm" className="btn-studio-primary flex-1 sm:flex-none text-xs h-9 px-4">
                  Accept
                </Button>
                <Button onClick={handleDecline} variant="outline" size="sm" className="flex-1 sm:flex-none text-xs h-9 px-4">
                  Decline
                </Button>
              </div>

              <button
                onClick={handleDecline}
                className="absolute top-3.5 right-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Close cookie banner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;

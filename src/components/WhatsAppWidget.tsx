import { useState } from "react";
import { MessageSquare, Phone, Copy, Check, X, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP_NUMBER = "9288419270";
const FORMATTED_PHONE = "+91 92884 19270";
const PREFILLED_MESSAGE = encodeURIComponent(
  "Hi BrandYatra! I'd like to discuss scaling my brand with your websites, ads, and AI automation."
);
const WHATSAPP_URL = `https://wa.me/91${WHATSAPP_NUMBER}?text=${PREFILLED_MESSAGE}`;

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(WHATSAPP_URL);
    setCopied(true);
    toast.success("WhatsApp link copied", {
      description: `Direct line: ${FORMATTED_PHONE}`,
    });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[310px] sm:w-[335px] rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <div>
                  <span className="text-xs font-bold text-foreground font-display block">
                    Brandयात्रा Direct Desk
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Typical reply under 15 mins
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Close WhatsApp card"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-3.5 p-3 rounded-xl border border-border bg-muted/40 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  WhatsApp & Voice
                </p>
                <p className="font-mono text-xs font-bold text-foreground tabular-nums mt-0.5">
                  {FORMATTED_PHONE}
                </p>
              </div>

              <button
                onClick={handleCopy}
                className="px-2.5 py-1.5 rounded-lg border border-border bg-card hover:bg-muted text-[11px] font-medium text-foreground flex items-center gap-1 transition-colors cursor-pointer"
                title="Copy WhatsApp link"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-muted-foreground" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3.5 space-y-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center gap-2 text-white font-semibold text-xs transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Open WhatsApp Chat</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={`tel:+91${WHATSAPP_NUMBER}`}
                className="w-full py-2.5 px-4 rounded-xl border border-border bg-background hover:bg-muted text-foreground text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-primary" />
                <span>Call Direct</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-12 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer"
        aria-label="Contact BrandYatra on WhatsApp"
      >
        {isOpen ? (
          <X className="w-4 h-4" />
        ) : (
          <>
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp Desk</span>
          </>
        )}
      </button>
    </div>
  );
};

export default WhatsAppWidget;

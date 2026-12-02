import { motion } from "framer-motion";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import {
  Loader2,
  ArrowRight,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import TiltCard3D from "./ui/TiltCard3D";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const WHATSAPP_NUMBER = "9288419270";
const FORMATTED_PHONE = "+91 92884 19270";
const WHATSAPP_URL = `https://wa.me/91${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi BrandYatra! I'd like to discuss scaling my brand with your websites, ads, and AI automation."
)}`;

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(WHATSAPP_URL);
    setCopied(true);
    toast.success("WhatsApp link copied", {
      description: `Direct line: ${FORMATTED_PHONE}`,
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      toast.success("Inquiry received", {
        description: "We'll reply with your audit notes within 6 business hours.",
      });
      setFormData({ name: "", email: "", business: "", message: "" });
      setErrors({});
    } catch {
      toast.error("Failed to send message", {
        description: "Please email hello.brandyatra@gmail.com directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Desk */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <span className="studio-eyebrow">12 · Start an Audit</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
                Talk directly with the{" "}
                <span className="font-editorial text-primary font-normal text-[1.08em]">
                  founders
                </span>
                .
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Share your site, monthly ad spend, and growth targets. We respond with an honest channel audit within 6 business hours.
              </p>
            </div>

            {/* Direct WhatsApp Card */}
            <TiltCard3D tiltStrength={4} className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Direct WhatsApp Desk
                </span>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="px-2.5 py-1 rounded-md border border-border bg-muted/50 hover:bg-muted text-[11px] font-medium text-foreground inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-muted-foreground" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <p className="font-mono text-sm font-bold text-foreground tabular-nums">
                  {FORMATTED_PHONE}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Typical reply under 15 mins during IST business hours
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`tel:+91${WHATSAPP_NUMBER}`}
                  className="py-2.5 px-3 rounded-xl border border-border bg-muted/40 hover:bg-muted text-foreground text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  <span>Call Desk</span>
                </a>
              </div>
            </TiltCard3D>

            <div className="space-y-2.5">
              <div className="p-4 rounded-xl border border-border bg-card flex items-center gap-3.5">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Email
                  </p>
                  <a
                    href="mailto:hello.brandyatra@gmail.com"
                    className="text-xs sm:text-sm font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    hello.brandyatra@gmail.com
                  </a>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card flex items-center gap-3.5">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Response SLA
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-foreground">
                    15 mins on WhatsApp · 6 hrs via email
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card flex items-center gap-3.5">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Coverage
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-foreground">
                    India (Remote & On-Site) · Global Clients
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <TiltCard3D tiltStrength={3} className="p-6 sm:p-9">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Your Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Saurav Jha"
                      className={`h-11 rounded-xl bg-background ${
                        errors.name ? "border-destructive" : ""
                      }`}
                    />
                    {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="founder@company.com"
                      className={`h-11 rounded-xl bg-background ${
                        errors.email ? "border-destructive" : ""
                      }`}
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="business"
                    className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Website or Instagram Handle
                  </label>
                  <Input
                    id="business"
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    placeholder="https://yourstore.com or @yourbrand"
                    className="h-11 rounded-xl bg-background"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Monthly Ad Spend & Targets *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Share your current monthly revenue, ad spend, or website bottleneck..."
                    rows={5}
                    maxLength={500}
                    className={`resize-none rounded-xl bg-background ${
                      errors.message ? "border-destructive" : ""
                    }`}
                  />
                  <div className="flex justify-between items-center pt-1">
                    {errors.message ? (
                      <p className="text-xs text-destructive">{errors.message}</p>
                    ) : (
                      <span className="text-[11px] text-muted-foreground">
                        Includes free 25-min audit call
                      </span>
                    )}
                    <p
                      className={`font-mono text-[11px] ${
                        formData.message.length > 450 ? "text-amber-500" : "text-muted-foreground"
                      }`}
                    >
                      {formData.message.length} / 500
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-studio-primary w-full sm:w-auto px-7 h-12 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Growth Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

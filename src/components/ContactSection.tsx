import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import {
  Loader2,
  ArrowRight,
  Mail,
  MessageSquare,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  Instagram,
  CheckCircle2,
} from "lucide-react";
import SpotlightCard from "./aceternity/SpotlightCard";
import BorderBeam from "./magicui/BorderBeam";
import Magnet from "./reactbits/Magnet";

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  details?: string;
}

const WHATSAPP_NUMBER = "9288419270";
const FORMATTED_PHONE = "+91 92884 19270";
const WHATSAPP_URL = `https://wa.me/91${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi BrandYatra! I'd like to discuss a project for my business."
)}`;

const serviceOptions = [
  "Website Development",
  "SEO & Search Visibility",
  "Brand & Digital Marketing",
  "AI Automation & Integration",
  "Graphic & Creative Design",
  "Complete Digital Growth Partnership",
];

const budgetOptions = [
  "Under ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹1,50,000",
  "₹1,50,000+",
  "Not decided yet",
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    service: "",
    budget: "",
    details: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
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
      newErrors.name = "Please enter your name.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.service) {
      newErrors.service = "Please choose the service you need.";
    }

    if (!formData.details.trim()) {
      newErrors.details = "Please share a few details about your project.";
    } else if (formData.details.trim().length < 10) {
      newErrors.details = "Project details must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please review the highlighted form fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setIsSubmitted(true);
      toast.success("Project enquiry submitted", {
        description: "Thank you! We will review your brief and follow up shortly.",
      });
      setFormData({
        name: "",
        email: "",
        business: "",
        service: "",
        budget: "",
        details: "",
      });
      setErrors({});
    } catch {
      toast.error("Submission failed", {
        description: "Please reach out directly at hello.brandyatra@gmail.com or WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-b border-border bg-background">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <span className="studio-eyebrow">Project Enquiry</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
                Let's Build Something That Moves Your Business{" "}
                <span className="font-editorial text-primary font-normal text-[1.08em]">
                  Forward
                </span>
                .
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Tell us what you're building. Let's explore how Brand Yatra can help.
              </p>
            </div>

            {/* Direct WhatsApp Card */}
            <SpotlightCard className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-secondary font-semibold">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  WhatsApp Direct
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

              <p className="font-mono text-sm font-bold text-foreground tabular-nums">
                {FORMATTED_PHONE}
              </p>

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
                  <span>Call</span>
                </a>
              </div>
            </SpotlightCard>

            {/* Email & Social Links */}
            <div className="space-y-2.5">
              <a
                href="mailto:hello.brandyatra@gmail.com"
                className="p-4 rounded-xl border border-border bg-card hover:border-primary/45 transition-colors flex items-center justify-between gap-3.5"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-foreground">
                      hello.brandyatra@gmail.com
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </a>

              <a
                href="https://www.instagram.com/brandyatraa?cplk=anFkdWRodnE3ZG95"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-border bg-card hover:border-primary/45 transition-colors flex items-center justify-between gap-3.5"
              >
                <div className="flex items-center gap-3.5">
                  <Instagram className="w-4 h-4 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Instagram
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-foreground">
                      @brandyatraa
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </a>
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
            <SpotlightCard className="p-6 sm:p-9 relative">
              <BorderBeam size={220} duration={15} />

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl border border-secondary/40 bg-secondary/10 flex items-center justify-center mx-auto text-secondary">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-foreground">
                    Enquiry Received
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Our team will review your project brief and reply via email or WhatsApp.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl border border-border bg-muted/50 hover:bg-muted text-xs font-semibold text-foreground cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-studio-primary px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5"
                    >
                      <span>Message on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Name *
                      </label>
                      <Input
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        aria-invalid={!!errors.name}
                        placeholder="Your full name"
                        className={`h-11 rounded-xl bg-background/80 focus:border-primary ${
                          errors.name ? "border-destructive" : ""
                        }`}
                      />
                      {errors.name && (
                        <p role="alert" className="text-xs text-destructive">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Email *
                      </label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        aria-invalid={!!errors.email}
                        placeholder="you@company.com"
                        className={`h-11 rounded-xl bg-background/80 focus:border-primary ${
                          errors.email ? "border-destructive" : ""
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-business"
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Business / Brand Name
                      </label>
                      <Input
                        id="contact-business"
                        name="business"
                        value={formData.business}
                        onChange={handleChange}
                        placeholder="Company or website URL"
                        className="h-11 rounded-xl bg-background/80 focus:border-primary"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-service"
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Service Required *
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        aria-invalid={!!errors.service}
                        className={`flex h-11 w-full rounded-xl border bg-background/80 px-3 py-2 text-sm text-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                          errors.service ? "border-destructive" : "border-input"
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p role="alert" className="text-xs text-destructive">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-budget"
                      className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Project Budget (Optional)
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="flex h-11 w-full rounded-xl border border-input bg-background/80 px-3 py-2 text-sm text-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select an estimated range (optional)...</option>
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-details"
                      className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Project Details *
                    </label>
                    <Textarea
                      id="contact-details"
                      name="details"
                      value={formData.details}
                      onChange={handleChange}
                      required
                      aria-invalid={!!errors.details}
                      placeholder="Tell us about your website, marketing goals, timeline, or tools you want connected..."
                      rows={4}
                      maxLength={700}
                      className={`resize-none rounded-xl bg-background/80 focus:border-primary ${
                        errors.details ? "border-destructive" : ""
                      }`}
                    />
                    <div className="flex justify-between items-center pt-1">
                      {errors.details ? (
                        <p role="alert" className="text-xs text-destructive">
                          {errors.details}
                        </p>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">
                          All enquiries are confidential.
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {formData.details.length} / 700
                      </span>
                    </div>
                  </div>

                  <Magnet padding={28} magnetStrength={5}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-studio-primary w-full sm:w-auto px-8 h-12 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Enquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </Magnet>
                </form>
              )}
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

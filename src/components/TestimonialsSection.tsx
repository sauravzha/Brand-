import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import TiltCard3D from "./ui/TiltCard3D";
import testimonialMan1 from "@/assets/testimonial-man-1.jpg";
import testimonialWoman1 from "@/assets/testimonial-woman-1.jpg";
import testimonialMan2 from "@/assets/testimonial-man-2.jpg";
import testimonialWoman2 from "@/assets/testimonial-woman-2.jpg";
import testimonialMan3 from "@/assets/testimonial-man-3.jpg";

const testimonials = [
  {
    name: "Rajesh Patel",
    role: "Founder, Urban Spice Kitchen",
    image: testimonialMan1,
    rating: 5,
    tag: "D2C Growth",
    text: "हमारा सपना था कि हमारी family recipe पूरे भारत में पहुंचे। Brandयात्रा ने हमारी Instagram presence को इतना मजबूत बनाया कि अब हमारे पास 3 शहरों में orders आते हैं। They truly understood our desi brand story!",
  },
  {
    name: "Ananya Krishnan",
    role: "Co-founder, EduKids Academy",
    image: testimonialWoman1,
    rating: 5,
    tag: "EdTech 5x",
    text: "Starting an online education platform felt daunting, but the Brandयात्रा team built social campaigns that resonated directly with Indian parents. Student enrollments grew 5x in four months.",
  },
  {
    name: "Arjun Malhotra",
    role: "CEO, FitIndia Studio",
    image: testimonialMan2,
    rating: 5,
    tag: "Local Ads",
    text: "मैं बहुत nervous था digital marketing के बारे में। But this team made everything clear and practical. Their YouTube ads brought walk-in members directly to my gym.",
  },
  {
    name: "Priya Sharma",
    role: "Founder, Ethnic Essence",
    image: testimonialWoman2,
    rating: 5,
    tag: "E-Commerce",
    text: "हमारे traditional sarees को modern market में launch करना चुनौतीपूर्ण था। Brandयात्रा की team ने Facebook और Instagram campaigns से हमें 10,000+ genuine customers दिलाए।",
  },
  {
    name: "Vikram Singh",
    role: "CEO, TechSolutions India",
    image: testimonialMan3,
    rating: 5,
    tag: "B2B SaaS",
    text: "As a B2B startup, हमें proper LinkedIn strategy की जरूरत थी। Brandयात्रा ने न सिर्फ हमारी visibility बढ़ाई बल्कि qualified demos भी generate किए, delivering 250% ROI.",
  },
  {
    name: "Meera Reddy",
    role: "Owner, Homemade Delights",
    image: testimonialWoman1,
    rating: 5,
    tag: "10x Return",
    text: "छोटे business के लिए marketing budget limited होता है। Brandयात्रा ने हमारे ₹50,000 के budget से ₹5 lakh का business generate कराया through focused Google Search campaigns.",
  },
  {
    name: "Karthik Iyer",
    role: "Founder, Learn & Grow",
    image: testimonialMan2,
    rating: 5,
    tag: "400% Lift",
    text: "Online coaching के लिए right students तक पहुंचना मुश्किल था। Their YouTube ads और SEO work ने हमारे course enrollments में 400% growth दिलाई।",
  },
];

const TestimonialsSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll, { passive: true });
      checkScroll();
    }
    return () => container?.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollTo({
        left:
          scrollContainerRef.current.scrollLeft +
          (direction === "left" ? -scrollAmount : scrollAmount),
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 border-b border-border bg-card/25 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-xl">
            <span className="studio-eyebrow">07 · Client Notes</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-foreground">
              Heard directly from{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                founders
              </span>{" "}
              we work with.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll testimonials left"
              className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${
                canScrollLeft
                  ? "border-border bg-card hover:border-foreground/40 text-foreground cursor-pointer"
                  : "border-border/40 bg-card/30 text-muted-foreground/30 cursor-not-allowed"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll testimonials right"
              className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${
                canScrollRight
                  ? "border-border bg-card hover:border-foreground/40 text-foreground cursor-pointer"
                  : "border-border/40 bg-card/30 text-muted-foreground/30 cursor-not-allowed"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        <div ref={scrollContainerRef} className="overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
          <div className="flex gap-5" style={{ width: "max-content" }}>
            {testimonials.map((testimonial) => (
              <div
                key={`${testimonial.name}-${testimonial.role}`}
                className="flex-shrink-0 w-[330px] sm:w-[390px]"
              >
                <TiltCard3D tiltStrength={4.5} className="p-6 sm:p-7 h-full">
                  <div className="flex flex-col justify-between h-full">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-0.5">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-border bg-muted text-muted-foreground">
                          {testimonial.tag}
                        </span>
                      </div>

                      <p className="text-sm text-foreground/90 leading-relaxed">
                        “{testimonial.text}”
                      </p>
                    </div>

                    <div className="flex items-center gap-3.5 pt-5 mt-6 border-t border-border">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover border border-border"
                      />
                      <div>
                        <p className="text-sm font-bold text-foreground">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

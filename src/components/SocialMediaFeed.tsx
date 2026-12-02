import { motion } from "framer-motion";
import { Instagram, ArrowUpRight, Eye, MessageCircle } from "lucide-react";
import TiltCard3D from "./ui/TiltCard3D";

interface SocialPost {
  id: number;
  image: string;
  badge: string;
  views: string;
  comments: string;
  title: string;
  snippet: string;
  link: string;
}

const socialPosts: SocialPost[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop",
    badge: "Ad Teardown",
    views: "24.2K views",
    comments: "184",
    title: "Why 90% of Meta Video Ads fail in the first 3 seconds",
    snippet:
      "We reviewed 150 DTC video hooks. Three visual openings consistently held thumb-stop rates above 42%.",
    link: "https://www.instagram.com/brandyatraa?cplk=anFkdWRodnE3ZG95",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop",
    badge: "Case Note",
    views: "18.6K views",
    comments: "96",
    title: "From ₹1.8L to ₹12.5L/month on Google Search",
    snippet:
      "The exact negative-keyword and single-theme ad group structure used for a B2B SaaS account last quarter.",
    link: "https://www.instagram.com/brandyatraa?cplk=anFkdWRodnE3ZG95",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=800&fit=crop",
    badge: "Sprint Ops",
    views: "31.5K views",
    comments: "230",
    title: "48-Hour Creative Testing Cadence",
    snippet:
      "How our creative strategists and motion editors ship 20 new ad variations every Monday.",
    link: "https://www.instagram.com/brandyatraa?cplk=anFkdWRodnE3ZG95",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=800&fit=crop",
    badge: "Stack Note",
    views: "42.1K views",
    comments: "312",
    title: "The 7-Tool Marketing Stack We Run in 2026",
    snippet:
      "The exact tools we deploy across client accounts for server-side attribution, creative tracking, and CRM routing.",
    link: "https://www.instagram.com/brandyatraa?cplk=anFkdWRodnE3ZG95",
  },
];

const SocialMediaFeed = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-border bg-card/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="studio-eyebrow">11 · Field Notes on Instagram</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-foreground">
              Ad teardowns & weekly{" "}
              <span className="font-editorial text-primary font-normal text-[1.08em]">
                experiments
              </span>
              .
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              We publish campaign breakdowns, creative hook tests, and tracking fixes regularly on Instagram.
            </p>
          </div>

          <a
            href="https://www.instagram.com/brandyatraa?cplk=anFkdWRodnE3ZG95"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:border-primary/50 text-xs font-semibold text-foreground transition-colors w-fit"
          >
            <Instagram className="w-4 h-4 text-primary" />
            <span>Follow @brandyatraa</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {socialPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="h-full"
            >
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full group"
              >
                <TiltCard3D tiltStrength={5} className="h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-background/90 text-foreground border border-border">
                      {post.badge}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-base font-bold font-display text-foreground group-hover:text-primary transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{post.snippet}</p>
                    </div>

                    <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {post.views}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" /> {post.comments}
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialMediaFeed;

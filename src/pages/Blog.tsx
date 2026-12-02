import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { blogPosts } from "@/data/blogPosts";

const categories = ["All", "Social Media", "AI & Tech", "PPC Advertising", "SEO", "Email Marketing", "Video Marketing"];

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-24 sm:pt-28">
        {/* Editorial Hero */}
        <section className="py-16 sm:py-20 border-b border-border/60 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <span className="studio-eyebrow">The Growth Dispatch</span>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display tracking-tight text-foreground">
                Strategies, teardowns, and tactical growth guides.
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Written by the growth engineers and creative strategists running high-performance campaigns daily at BrandYatra.
              </p>

              {/* Search */}
              <div className="pt-4 max-w-lg">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search articles, guides, teardowns..."
                    className="pl-10 h-11 bg-card border-border text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Navigation */}
        <section className="py-6 border-b border-border/60 sticky top-20 bg-background/95 backdrop-blur-md z-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide text-xs font-medium">
              {categories.map((cat) => {
                const isActive = cat === selectedCategory;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-foreground text-background font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredPosts.map((post, index) => (
                  <BlogCard key={index} {...post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 space-y-3">
                <p className="text-lg font-medium text-foreground">No articles match your search.</p>
                <p className="text-sm text-muted-foreground">Try clearing your filters or searching a different term.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;

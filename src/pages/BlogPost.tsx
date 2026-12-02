import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, User, Share2, Bookmark } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import FadeIn from "@/components/FadeIn";
import { blogPosts } from "@/data/blogPosts";
import { toast } from "sonner";

const BlogPost = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [isBookmarked, setIsBookmarked] = useState(false);
    const post = blogPosts.find(p => p.slug === slug);

    const handleShare = async () => {
        const url = window.location.href;
        if (navigator.share && post) {
            try {
                await navigator.share({ title: post.title, url });
                return;
            } catch {
                // Fall back to clipboard copy if share is dismissed or unavailable
            }
        }
        await navigator.clipboard.writeText(url);
        toast.success("Article link copied to clipboard");
    };

    const handleBookmark = () => {
        setIsBookmarked((prev) => {
            const next = !prev;
            toast.success(next ? "Saved to your reading list" : "Removed from saved articles");
            return next;
        });
    };

    if (!post) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center">
                <h1 className="text-4xl font-bold mb-4">Post not found</h1>
                <Button onClick={() => navigate("/blog")}>Back to Blog</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-24 pb-20">
                <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <FadeIn direction="up">
                        <Button
                            variant="ghost"
                            onClick={() => navigate("/blog")}
                            className="mb-8 hover:bg-primary/10"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Blog
                        </Button>
                    </FadeIn>

                    <FadeIn direction="up" delay={0.1}>
                        <div className="space-y-6 mb-12">
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                                    {post.category}
                                </span>
                                <span className="text-muted-foreground text-sm">•</span>
                                <span className="text-muted-foreground text-sm">{post.readTime}</span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins leading-tight">
                                {post.title}
                            </h1>

                            <div className="flex items-center justify-between border-y border-border/50 py-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                                        <User className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">{post.author}</p>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Calendar className="w-3 h-3" />
                                            <span>{post.date}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        aria-label="Bookmark article"
                                        onClick={handleBookmark}
                                        className="rounded-full hover:bg-primary/10"
                                    >
                                        <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-primary text-primary" : ""}`} />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        aria-label="Share article"
                                        onClick={handleShare}
                                        className="rounded-full hover:bg-primary/10"
                                    >
                                        <Share2 className="w-5 h-5" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn direction="up" delay={0.2}>
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden mb-12">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                        </div>
                    </FadeIn>

                    <FadeIn direction="up" delay={0.3}>
                        <div
                            className="prose prose-invert max-w-none prose-lg prose-headings:font-poppins prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary hover:prose-a:text-primary/80"
                            dangerouslySetInnerHTML={{ __html: post.content || `<p>${post.excerpt}</p><p>Full content coming soon...</p>` }}
                        />
                    </FadeIn>
                </article>
            </main>

            <Footer />
        </div>
    );
};

export default BlogPost;

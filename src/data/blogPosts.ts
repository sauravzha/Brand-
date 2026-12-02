export interface BlogPostData {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  slug: string;
  content: string;
}

export const blogPosts: BlogPostData[] = [
  {
    title: "Instagram Reels vs Stories: Which Drives More Engagement in 2025?",
    excerpt:
      "Deep dive into the latest Instagram algorithm changes and how Indian brands can use short-form video content to maximize reach and conversions. Learn the winning strategies from top performers.",
    author: "Priya Sharma",
    date: "Jan 15, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
    category: "Social Media",
    slug: "instagram-reels-vs-stories-2025",
    content: `
      <p class="mb-6">Social media marketing in India is shifting fast, and Instagram remains at the center of that shift. Between Reels and Stories, each format serves a distinct job in the funnel.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">The Rise of Reels in India</h2>
      <p class="mb-6">Instagram Reels has become the default short-form video feed for millions of Indian users. The ranking system favors original video, giving Reels far broader non-follower reach than static posts or Stories.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Stories: The Retention Channel</h2>
      <p class="mb-6">While Reels bring in new viewers, Stories keep existing followers engaged. Interactive stickers, polls, and behind-the-scenes clips turn passive followers into active buyers.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">The Practical Split</h2>
      <p class="mb-6">Use Reels to reach new audiences and Stories to nurture and convert the people already following you. Accounts publishing 4–5 Reels per week consistently outperform static-only feeds on discovery.</p>
    `,
  },
  {
    title: "The AI Revolution in Digital Marketing: Tools Every Startup Needs",
    excerpt:
      "How artificial intelligence is changing marketing automation, content production, and customer targeting—and the practical tools that fit a startup budget.",
    author: "Arjun Mehta",
    date: "Jan 12, 2025",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    category: "AI & Tech",
    slug: "ai-revolution-digital-marketing",
    content: `
      <p class="mb-6">AI tools are now part of everyday marketing operations. For lean startups in India, using AI tools well lets a small team ship campaigns at the pace of a much larger organization.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Faster First Drafts, Human Editing</h2>
      <p class="mb-6">Generative tools speed up research, outlines, and ad variations, but human review keeps the brand voice accurate and prevents generic copy from going live.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Predictive Analytics</h2>
      <p class="mb-6">Modern analytics platforms spot repeat-purchase windows and churn risk from historical order data, helping teams time retention campaigns before customers drop off.</p>
    `,
  },
  {
    title: "Google Ads vs Facebook Ads: Where Should Startups Invest First?",
    excerpt:
      "A direct cost-benefit comparison of Google Ads and Facebook Ads for Indian startups, using data from 50+ campaigns across industries.",
    author: "Vikram Desai",
    date: "Jan 8, 2025",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    category: "PPC Advertising",
    slug: "google-ads-vs-facebook-ads",
    content: `
      <p class="mb-6">Early-stage founders often have to pick one paid channel before scaling both. The right starting point depends on whether customers already search for what you sell.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">When Google Search Wins</h2>
      <p class="mb-6">If buyers have existing search intent—such as SaaS tools, local services, or specific B2B categories—Google Search captures demand at the exact moment of need.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">When Meta Ads Win</h2>
      <p class="mb-6">For impulse-friendly DTC products or new categories where nobody searches by name yet, Meta (Instagram and Facebook) builds awareness and drives conversions through strong creative hooks.</p>
    `,
  },
  {
    title: "SEO in 2025: The Ultimate Guide for Local Indian Businesses",
    excerpt:
      "A practical local SEO guide for Indian businesses covering keyword research, Google Business Profile optimization, and content that ranks.",
    author: "Sneha Kapoor",
    date: "Jan 5, 2025",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=600&fit=crop",
    category: "SEO",
    slug: "seo-guide-2025-local-businesses",
    content: `
      <p class="mb-6">Local search intent drives high-converting calls and store visits across Indian cities. Ranking in the local map pack often beats broad national keywords on ROI.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Google Business Profile Fundamentals</h2>
      <p class="mb-6">Keep your business name, address, phone number, categories, and service areas consistent across directories. Regular photo updates and genuine customer reviews directly lift local visibility.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">City & Service Landing Pages</h2>
      <p class="mb-6">Create dedicated pages for each core service and city you serve, backed by clear pricing, FAQs, and local proof rather than thin duplicate copy.</p>
    `,
  },
  {
    title: "Email Marketing Automation That Converts: A Step-by-Step Guide",
    excerpt:
      "Build automated email sequences that nurture leads and recover lost carts, with templates and examples from Indian e-commerce brands.",
    author: "Rahul Joshi",
    date: "Dec 28, 2024",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
    category: "Email Marketing",
    slug: "email-marketing-automation-guide",
    content: `
      <p class="mb-6">Paid acquisition costs keep rising, which makes owned email flows one of the highest-margin levers in e-commerce and SaaS.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Three Flows to Launch First</h2>
      <p class="mb-6">Start with a welcome series for new subscribers, a 3-step abandoned cart sequence, and a post-purchase onboarding flow that turns first-time buyers into repeat customers.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Keep Copy Focused</h2>
      <p class="mb-6">Each email should have one clear goal and one primary call to action. Measure revenue per recipient and unsubscribe rate rather than open rate alone.</p>
    `,
  },
  {
    title: "YouTube Marketing for Startups: From Zero to 10K Subscribers",
    excerpt:
      "How to build a profitable YouTube channel from scratch: content strategy, search optimization, thumbnail design, and monetization for Indian audiences.",
    author: "Ananya Reddy",
    date: "Dec 22, 2024",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=600&fit=crop",
    category: "Video Marketing",
    slug: "youtube-marketing-startups-guide",
    content: `
      <p class="mb-6">YouTube compounds over time in a way social feeds rarely do: a well-targeted tutorial or teardown can bring qualified traffic for years.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Target High-Intent Search Topics First</h2>
      <p class="mb-6">Before chasing broad viral topics, answer the exact comparison, setup, and pricing questions your buyers already type into YouTube search.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Thumbnails and First 30 Seconds</h2>
      <p class="mb-6">Pair a clear, high-contrast thumbnail with an opening 30 seconds that states the outcome immediately—no long channel intros.</p>
    `,
  },
];

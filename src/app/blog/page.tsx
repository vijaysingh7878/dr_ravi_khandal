import type { Metadata } from "next";
import BlogListClient from "@/components/BlogListClient";
import { blogPosts, siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `Blog - Digital Marketing Insights | ${siteConfig.brandName}`,
  description:
    "Read the latest digital marketing, SEO, PPC, web development, social media, and video editing insights from Rising India.",
};

export default function BlogPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2241] via-[#0E2B52] to-[#07172E] text-white py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F25C05]/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FF8A3D]">
              Digital Marketing Insights
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Latest Blogs
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Actionable guides on SEO, PPC advertising, web development, social media growth, and video editing from the {siteConfig.brandName} team.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Listing */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogListClient posts={blogPosts} />
        </div>
      </section>
    </div>
  );
}

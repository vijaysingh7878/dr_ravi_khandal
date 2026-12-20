import type { Metadata } from "next";
import BlogListClient from "@/components/BlogListClient";
import PageBanner from "@/components/PageBanner";
import { blogPosts, siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `Health Blogs | ${siteConfig.brandName}`,
  description:
    "Patient education articles on piles, fissure, hernia, gallstones, colonoscopy, and recovery after surgery.",
};

export default function BlogPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Health Blogs"
        title="Patient education articles"
        description="These notes explain common symptoms and preparation for procedures. They do not replace an in-person consultation."
      />
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogListClient posts={blogPosts} />
        </div>
      </section>
    </div>
  );
}

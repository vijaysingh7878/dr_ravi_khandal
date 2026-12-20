import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { blogPosts, siteConfig } from "@/data/siteContent";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return { title: `Blog Not Found | ${siteConfig.brandName}` };
  }
  return {
    title: `${post.title} | ${siteConfig.brandName}`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3D8C] via-[#0E3A75] to-[#072A63] text-white py-16 lg:py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1F9D4A]/20 blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#5FCF84] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Blogs
          </Link>

          <span className="inline-block rounded-full bg-[#1F9D4A] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {post.category}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#1F9D4A]" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#1F9D4A]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#1F9D4A]" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-lg font-medium text-[#0B3D8C] leading-relaxed border-l-4 border-[#1F9D4A] pl-5 py-1 bg-[#E8F7EE]/60 rounded-r-xl">
            {post.excerpt}
          </p>

          <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed pt-2">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* CTA Card */}
          <div className="mt-12 rounded-2xl bg-[#0B3D8C] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Need a consultation about these symptoms?
              </h2>
              <p className="text-sm text-slate-300">
                Book a visit with {siteConfig.doctorName} at Shri Ganpati Hospital, Jaipur.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#1F9D4A] hover:bg-[#178A3E] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors shrink-0"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D8C]">
            More health articles
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group bg-white rounded-xl border border-slate-200 hover:border-[#1F9D4A] p-6 transition-all"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1F9D4A]">
                  {item.category}
                </span>
                <h3 className="text-base font-bold text-[#0B3D8C] group-hover:text-[#1F9D4A] transition-colors mt-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-3">{item.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { BlogPost } from "@/data/siteContent";

interface BlogListClientProps {
  posts: BlogPost[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, query, selectedCategory]);

  const shownPosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  return (
    <div className="space-y-10">
      {/* Search + Category Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        {/* Search Input */}
        <div className="relative w-full lg:w-60">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(6);
            }}
            placeholder="Search blogs..."
            className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] pl-10 pr-4 py-2.5 text-sm text-[#0B2241] focus:bg-white focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20 transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-nowrap items-center gap-2 overflow-x-auto min-w-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(6);
                }}
                className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#F25C05] text-white shadow-sm shadow-[#F25C05]/30"
                    : "bg-[#F8FAFC] text-[#0B2241] border border-slate-200 hover:border-[#F25C05] hover:text-[#F25C05]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Cards Grid */}
      {shownPosts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <p className="text-lg font-bold text-[#0B2241]">No matching blogs found</p>
          <p className="text-sm text-slate-500">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="inline-flex items-center justify-center bg-[#0B2241] text-white text-xs font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shownPosts.map((post) => (
            <article
              key={post.slug}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-[#F25C05] shadow-sm hover:shadow-xl hover:shadow-[#0B2241]/5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Branded Top Banner */}
                <div className="relative h-44 bg-gradient-to-br from-[#0B2241] via-[#13335F] to-[#07172E] p-6 flex flex-col justify-between">
                  <span className="self-start inline-block rounded-full bg-[#F25C05] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {post.category}
                  </span>
                  <p className="text-white/90 text-xs font-semibold uppercase tracking-widest">
                    Rising India Insights
                  </p>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#F25C05]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#F25C05]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#0B2241] group-hover:text-[#F25C05] transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F25C05] hover:text-[#D94E00] transition-colors"
                >
                  Read More »
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Load More Button */}
      {hasMore && (
        <div className="text-center pt-4">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 3)}
            className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#153560] text-white text-sm font-semibold px-8 py-3.5 rounded-lg shadow-md transition-colors cursor-pointer"
          >
            Load More Blogs
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

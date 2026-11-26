"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Eye, Heart, Search } from "lucide-react";
import type { BlogPost } from "@/lib/types";

export function BlogsExplorer({ blogs }: { blogs: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(blogs.map((b) => b.category)))];

  const filtered = blogs.filter((b) => {
    const matchesCat = category === "All" || b.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.excerpt.toLowerCase().includes(q) ||
      b.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setCategory(cat)}
              className={`label-micro rounded-full px-4 py-2 transition ${
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles or tags..."
            className="field !py-2.5 !pl-10 !rounded-full text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel p-12 text-center text-sm text-muted-foreground">
          No articles match your search.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((post) => (
            <Link
              key={post.id}
              href={`/blogs/${post.slug}`}
              className="panel card-hover flex flex-col justify-between p-7 md:p-8"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="label-micro rounded-full bg-violet-accent/15 px-3 py-1.5 text-foreground">
                    {post.category}
                  </span>
                  <span className="label-micro flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold leading-tight tracking-tight">
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                <span className="label-micro flex items-center gap-1.5 text-foreground">
                  Read article
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" /> {post.views}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5" /> {post.likes}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

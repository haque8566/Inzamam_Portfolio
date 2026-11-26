import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { getBlogBySlug } from "@/lib/db";
import { MarkdownView } from "@/components/MarkdownView";
import { EntityEngagement } from "@/components/EntityEngagement";

async function BlogDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connection();
  const post = getBlogBySlug(slug);
  if (!post || !post.published) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 pt-32 pb-16 space-y-8">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-emerald-500"
      >
        <ArrowLeft className="h-4 w-4" />
        All Articles
      </Link>

      <header className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-medium text-emerald-600 dark:text-emerald-400">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {post.createdAt.slice(0, 10)}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
          {post.title}
        </h1>

        <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((t) => (
              <span
                key={t}
                className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
              >
                #{t}
              </span>
            ))}
          </div>

          <EntityEngagement
            endpoint={`/api/blogs/${post.slug}`}
            initialViews={post.views}
            initialLikes={post.likes}
          />
        </div>
      </header>

      <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-6 sm:p-8">
        <MarkdownView content={post.content} />
      </div>
    </article>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-zinc-500">Loading article...</div>}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

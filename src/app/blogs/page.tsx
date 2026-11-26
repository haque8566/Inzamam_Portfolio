import { Suspense } from "react";
import { connection } from "next/server";
import { getBlogs } from "@/lib/db";
import { BlogsExplorer } from "@/components/BlogsExplorer";

async function BlogsContent() {
  await connection();
  const blogs = getBlogs(false);

  return (
    <div>
      <section className="relative overflow-hidden px-6 pb-16 pt-40 md:px-10 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 size-[720px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: "var(--gradient-orb)" }}
        />
        <div className="mx-auto max-w-[1310px]">
          <p className="label-micro">Writing</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Field notes from
            <span className="ml-3 font-serif text-[0.82em] font-normal italic text-muted-foreground">
              production.
            </span>
          </h1>
          <p className="mt-6 max-w-[680px] text-base leading-relaxed text-muted-foreground">
            Practical write-ups from real projects — software architecture, AI integration, WordPress, technical SEO, local SEO, lead generation and deployment lessons.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-[1310px]">
          <BlogsExplorer blogs={blogs} />
        </div>
      </section>
    </div>
  );
}

export default function BlogsPage() {
  return (
    <Suspense fallback={<div className="pt-40 p-16 text-center text-sm text-muted-foreground">Loading articles...</div>}>
      <BlogsContent />
    </Suspense>
  );
}

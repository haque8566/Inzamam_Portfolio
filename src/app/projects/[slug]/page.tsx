import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { getProjectBySlug } from "@/lib/db";
import { MarkdownView } from "@/components/MarkdownView";
import { EntityEngagement } from "@/components/EntityEngagement";

async function ProjectDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connection();
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-16 space-y-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-emerald-500"
      >
        <ArrowLeft className="h-4 w-4" />
        All Projects
      </Link>

      <div
        className={`rounded-3xl border border-zinc-200 dark:border-white/10 bg-gradient-to-br ${project.gradient} p-8 sm:p-10 space-y-5`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-zinc-950/70 px-3 py-1 text-xs font-medium text-white">
            {project.category}
          </span>
          <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            {project.status}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">
            {project.title}
          </h1>
          {project.tagline && (
            <p className="text-base font-medium text-emerald-700 dark:text-emerald-300">
              {project.tagline}
            </p>
          )}
        </div>

        <p className="text-base text-zinc-700 dark:text-zinc-200 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 dark:bg-white px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/20 bg-white/70 dark:bg-zinc-900/70 px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white hover:border-emerald-500/50 transition"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}
          </div>

          <EntityEngagement
            endpoint={`/api/projects/${project.slug}`}
            initialViews={project.views}
            initialLikes={project.likes}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-700 dark:text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-6 sm:p-8">
        <MarkdownView content={project.content || project.description} />
      </div>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-zinc-500">Loading project...</div>}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

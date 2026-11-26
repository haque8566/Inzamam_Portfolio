"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Eye, Heart } from "lucide-react";
import type { ProjectItem } from "@/lib/types";

export function ProjectCard({ project, index = 0 }: { project: ProjectItem; index?: number }) {
  const [likes, setLikes] = useState(project.likes);
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    if (liked) return;
    setLiked(true);
    setLikes((n) => n + 1);
    try {
      const res = await fetch(`/api/projects/${project.slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like" }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.project?.likes) setLikes(data.project.likes);
      }
    } catch {}
  };

  return (
    <article className="panel grid gap-8 overflow-hidden p-7 md:p-9 lg:grid-cols-2 lg:items-center">
      <div className="overflow-hidden rounded-[1.5rem] border border-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/project-${(index % 5) + 1}.svg`}
          alt={`${project.title} preview`}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <div>
        <p className="label-micro">
          {project.category} · {project.techStack.slice(0, 3).join(" · ")}
        </p>
        <h2 className="mt-4 font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-tight tracking-tight">
          {project.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="label-micro rounded-full border border-border bg-surface-2 px-3 py-1 text-foreground/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-cta label-micro flex items-center gap-2 rounded-full px-4 py-2.5"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Project
              </a>
            )}
            <Link
              href={`/projects/${project.slug}`}
              className="theme-cta-hover label-micro flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2.5 text-foreground"
            >
              Case Study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={handleLike}
              className={`inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 transition ${
                liked ? "text-magenta-accent border-magenta-accent/40" : "hover:text-foreground"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
              <span>{likes}</span>
            </button>
            <span className="inline-flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {project.views}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

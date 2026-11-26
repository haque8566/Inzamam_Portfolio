import { Suspense } from "react";
import { connection } from "next/server";
import { getProjects } from "@/lib/db";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";

async function ProjectsContent() {
  await connection();
  const projects = getProjects(false);

  return (
    <div>
      <section className="relative overflow-hidden px-6 pb-16 pt-40 md:px-10 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 size-[720px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: "var(--gradient-orb)" }}
        />
        <div className="mx-auto max-w-[1310px]">
          <p className="label-micro">Selected work</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Systems in
            <span className="ml-3 font-serif text-[0.82em] font-normal italic text-muted-foreground">
              production.
            </span>
          </h1>
          <p className="mt-6 max-w-[680px] text-base leading-relaxed text-muted-foreground">
            Platforms I designed, built, optimized, deployed and maintain — across SaaS, logistics, local SEO, lead generation, mobile apps and AI automation.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-[1310px]">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="pt-40 p-16 text-center text-sm text-muted-foreground">Loading projects...</div>}>
      <ProjectsContent />
    </Suspense>
  );
}

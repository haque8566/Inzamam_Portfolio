import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, Briefcase, Calendar, FileText } from "lucide-react";
import { getProfile } from "@/lib/db";

async function AboutContent() {
  await connection();
  const profile = getProfile();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-16 pt-40 md:px-10 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 size-[720px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: "var(--gradient-orb)" }}
        />
        <div className="mx-auto max-w-[1310px]">
          <p className="label-micro">About me</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Building for
            <span className="ml-3 font-serif text-[0.82em] font-normal italic text-muted-foreground">
              production.
            </span>
          </h1>
          <p className="mt-6 max-w-[680px] text-base leading-relaxed text-muted-foreground">
            {profile.bio}
          </p>
        </div>
      </section>

      {/* Summary Panel + Resume CTA */}
      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-[1310px]">
          <div className="panel flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <p className="label-micro">A little more about me</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">
                Developer, builder, SEO practitioner and problem solver.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {profile.extendedBio}
              </p>
            </div>
            <Link
              href="/resume"
              className="theme-cta flex w-fit shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-widest uppercase"
            >
              <FileText className="h-4 w-4" />
              View Resume
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Polaroid Feature */}
      <section className="overflow-hidden px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-[1310px]">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <figure
                className="mx-auto w-[80%] max-w-[380px] overflow-hidden rounded-lg p-4 pb-10 shadow-[var(--shadow-float)] md:p-6 md:pb-12"
                style={{ backgroundColor: "var(--polaroid)" }}
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/profile-photo.jpg"
                    alt="Full Stack Developer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption
                  className="mt-3 text-center font-serif text-sm italic"
                  style={{ color: "var(--polaroid-caption)" }}
                >
                  Full Stack Developer
                </figcaption>
              </figure>
            </div>
            <div>
              <p className="label-micro">Behind the code</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-tight">
                Building things{" "}
                <span className="font-serif font-normal italic text-muted-foreground">
                  that actually work.
                </span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                I work across frontend, backend, APIs, databases, deployments, mobile apps, SEO and AI integrations — turning ideas into systems that are reliable in production and useful for growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-[1310px] space-y-6">
          <p className="label-micro">Career</p>
          <h2 className="font-display text-3xl font-bold tracking-tight">Experience</h2>
          <div className="space-y-5">
            {profile.experience.map((exp, idx) => (
              <div key={idx} className="panel p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                    <p className="mt-1 text-sm font-medium text-emerald-accent flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="label-micro inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-surface-2 px-3 py-1.5">
                    <Calendar className="h-3 w-3" />
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="label-micro rounded-full border border-border px-3 py-1 text-foreground/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="pt-8 space-y-5">
            <p className="label-micro">Education</p>
            <h2 className="font-display text-3xl font-bold tracking-tight">Academic Background</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {profile.education.map((edu, idx) => (
                <div key={idx} className="panel p-7 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="label-micro text-emerald-accent">{edu.score}</span>
                    {edu.period && <span className="label-micro">{edu.period}</span>}
                  </div>
                  <h3 className="font-display text-xl font-bold">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="pt-40 p-16 text-center text-sm text-muted-foreground">Loading...</div>}>
      <AboutContent />
    </Suspense>
  );
}
